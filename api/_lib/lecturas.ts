/**
 * Lecturas públicas del sitio (artículos, ajustes y autor) sin despertar a la base en cada visita.
 *
 * Neon cobra las horas que la base está encendida y la apaga tras 5 minutos sin consultas. Los robots piden
 * páginas a toda hora, así que consultando en cada una no se apagaba nunca (dic 2026: 80 de las 100 horas del
 * mes en 16 días). Aquí se consulta una vez al día y todo lo demás sale de la caché de Vercel, que sobrevive a
 * las publicaciones del sitio. Al guardar desde el panel o con `script/cargar-articulos.ps1` la copia se
 * renueva en ese momento (`renovarBlog`). Un cambio hecho directo en la base tarda hasta un día en verse.
 *
 * Si la base no contesta se entrega la última copia, aunque ya tenga más de un día.
 */
import { getCache, waitUntil } from "@vercel/functions";
import { desc, eq } from "drizzle-orm";
import { db } from "./db.js";
import { authors, blogPosts, siteSettings, type BlogPost, type ResumenArticulo } from "../../shared/schema.js";

const FRESCA = 24 * 60 * 60 * 1000;
/** Cuánto se conserva la copia por si la base no contesta, en segundos. */
const RESPALDO = 30 * 24 * 60 * 60;
/** Si la base falla, cuánto esperar antes de volver a intentarlo. */
const REINTENTO = 10 * 60 * 1000;

interface Copia<T> {
  /** Cuándo se leyó de la base. */
  leida: number;
  valor: T;
}

const cache = () => getCache({ namespace: "sitio-v1" });

async function copia<T>(clave: string): Promise<Copia<T> | undefined> {
  try {
    return ((await cache().get(clave)) as Copia<T> | null) ?? undefined;
  } catch (error) {
    console.error("Caché, al leer:", error);
    return undefined;
  }
}

async function guardar<T>(clave: string, valor: T, leida: number) {
  try {
    await cache().set(clave, { leida, valor }, { ttl: RESPALDO, name: clave });
  } catch (error) {
    console.error("Caché, al guardar:", error);
  }
}

const esFresca = (c: { leida: number }) => Date.now() - c.leida < FRESCA;

/** Una página pide varias cosas a la vez: si la misma lectura ya va en camino, se espera esa. */
const enCamino = new Map<string, Promise<Copia<unknown>>>();

function leer<T>(clave: string, consultar: () => Promise<T>): Promise<Copia<T>> {
  let lectura = enCamino.get(clave) as Promise<Copia<T>> | undefined;
  if (!lectura) {
    lectura = leerAhora(clave, consultar).finally(() => enCamino.delete(clave));
    enCamino.set(clave, lectura);
  }
  return lectura;
}

async function leerAhora<T>(clave: string, consultar: () => Promise<T>): Promise<Copia<T>> {
  const guardada = await copia<T>(clave);
  if (guardada && esFresca(guardada)) return guardada;
  try {
    const nueva = { leida: Date.now(), valor: await consultar() };
    // Para comprobar en los registros de Vercel que la base se consulta de vez en cuando y no en cada visita.
    console.log(`Base consultada: ${clave}`);
    waitUntil(guardar(clave, nueva.valor, nueva.leida));
    return nueva;
  } catch (error) {
    if (!guardada) throw error;
    console.error(`La base no contestó; se usa la copia de "${clave}":`, error);
    waitUntil(guardar(clave, guardada.valor, Date.now() - FRESCA + REINTENTO));
    return guardada;
  }
}

/** La caché guarda JSON: la fecha vuelve como texto. */
const conFecha = <T extends { createdAt: Date }>(p: T): T => ({ ...p, createdAt: new Date(p.createdAt) });
const sinTexto = ({ content: _content, ...resumen }: BlogPost): ResumenArticulo => resumen;
const clavePost = (slug: string) => `articulo:${slug}`;

const todos = () => leer("articulos", () => db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt)));

/** Todos los artículos con su texto, del más nuevo al más viejo. Pesa: para listas usa `resumenes`. */
export const articulos = async (): Promise<BlogPost[]> => (await todos()).valor.map(conFecha);

/** Los artículos sin su texto, del más nuevo al más viejo. */
export async function resumenes(): Promise<ResumenArticulo[]> {
  const guardada = await copia<ResumenArticulo[]>("resumenes");
  if (guardada && esFresca(guardada)) return guardada.valor.map(conFecha);
  const { valor, leida } = await todos();
  const lista = valor.map(sinTexto);
  waitUntil(guardar("resumenes", lista, leida));
  return lista.map(conFecha);
}

/** Un artículo por su slug (o su id). */
export async function articulo(identificador: string): Promise<BlogPost | undefined> {
  const guardada = await copia<BlogPost>(clavePost(identificador));
  if (guardada && esFresca(guardada)) return conFecha(guardada.valor);
  // Los robots piden muchas direcciones que no existen: se descartan con la lista ligera.
  const existe = (await resumenes()).find((p) => p.slug === identificador || p.id === identificador);
  if (!existe) return undefined;
  const { valor, leida } = await todos();
  const post = valor.find((p) => p.id === existe.id);
  if (post) waitUntil(guardar(clavePost(post.slug), post, leida));
  return post && conFecha(post);
}

/** Después de crear, cambiar o borrar un artículo. `slugs`: el de ahora y el de antes. Nunca lanza error. */
export async function renovarBlog(...slugs: (string | undefined)[]) {
  try {
    const leida = Date.now();
    const lista = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
    await Promise.all([
      guardar("articulos", lista, leida),
      guardar("resumenes", lista.map(sinTexto), leida),
      ...slugs.filter((s): s is string => !!s).map((slug) => {
        const post = lista.find((p) => p.slug === slug);
        return post ? guardar(clavePost(slug), post, leida) : cache().delete(clavePost(slug));
      }),
    ]);
  } catch (error) {
    console.error("No se pudo renovar la copia de los artículos:", error);
  }
}

export const ajustes = async () =>
  (await leer("ajustes", async () => (await db.select().from(siteSettings).where(eq(siteSettings.id, 1)))[0] ?? {})).valor;
export const autor = async () =>
  (await leer("autor", async () => (await db.select().from(authors).where(eq(authors.id, 1)))[0] ?? {})).valor;

export const renovarAjustes = (valor: unknown) => guardar("ajustes", valor, Date.now());
export const renovarAutor = (valor: unknown) => guardar("autor", valor, Date.now());
