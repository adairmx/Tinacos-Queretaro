import { useQuery } from "@tanstack/react-query";
import type { SiteSettings } from "@shared/schema";
import { NEGOCIO } from "@shared/seo";

export default function Footer() {
  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/settings"],
  });

  const siteTitle = settings?.title || "MonsterCo";

  return (
    <footer data-boton="pie" className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-brand font-black text-3xl mb-4 tracking-wide text-black" style={{ WebkitTextStroke: "1.5px hsl(var(--primary))" }}>
              {siteTitle}
            </h3>
            <p className="text-slate-400 text-sm max-w-xs">
              Servicio profesional de limpieza y desinfección de sistemas de almacenamiento de agua en Querétaro.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Servicios</h4>
            <ul className="text-sm text-slate-400">
              <li><a href="/#services" className="inline-flex min-h-11 items-center hover:text-white transition-colors">Lavado de Tinacos</a></li>
              <li><a href="/#services" className="inline-flex min-h-11 items-center hover:text-white transition-colors">Lavado de Cisternas</a></li>
              <li><a href="/#zones" className="inline-flex min-h-11 items-center hover:text-white transition-colors">Zonas de Cobertura</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Querétaro, Qro. México</li>
              <li><a href={`tel:${NEGOCIO.telefono}`} className="inline-flex min-h-11 items-center hover:text-white transition-colors">Tel: 442 501 6667</a></li>
              <li>lavadodetinacosqueretaro@gmail.com</li>
            </ul>
          </div>
        </div>
        
        {/* Enlaces de Cobertura Nacional para SEO Local e Interlinking */}
        <div className="border-t border-slate-800/80 pt-6 pb-2 text-xs text-slate-400">
          <span className="font-bold text-slate-300 block mb-2 uppercase tracking-wider text-[11px]">
            Cobertura Nacional de Lavado de Tinacos y Cisternas:
          </span>
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-2">
            <a href="/" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Querétaro</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/cdmx" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">CDMX</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/edomex" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Edomex</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/guadalajara" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Guadalajara y Zapopan</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/monterrey" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Monterrey</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/puebla" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Puebla y Cholula</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/toluca" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Toluca y Metepec</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/cuernavaca" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Cuernavaca</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/leon" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">León</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/merida" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Mérida</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/san-luis-potosi" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">San Luis Potosí</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/aguascalientes" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Aguascalientes</a>
            <span className="hidden text-slate-600 sm:inline" aria-hidden="true">•</span>
            <a href="/cancun" className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 hover:text-white transition-colors">Cancún</a>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-6 pt-6 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {siteTitle}. Todos los derechos reservados.</p>
          <p className="mt-1 flex flex-wrap items-center justify-center">
            <a href="/terminos" className="inline-flex min-h-11 items-center px-1 hover:text-white transition-colors">Términos y condiciones</a>
            <span className="mx-2 text-slate-600">•</span>
            <a href="/terminos#privacidad" className="inline-flex min-h-11 items-center px-1 hover:text-white transition-colors">Aviso de privacidad</a>
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500 break-words">
            Desarrollado con precisión quirúrgica, los más altos estándares y desbordante pasión
            por{" "}
            <a
              href="https://goinvictvs.com"
              target="_blank"
              rel="noopener"
              className="font-semibold text-slate-400 hover:text-white hover:underline"
            >
              Invictvs
            </a>{" "}
            — Desarrollando
            mundos nuevos desde 2013
          </p>
        </div>
      </div>
    </footer>
  );
}
