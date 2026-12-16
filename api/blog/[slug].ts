import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq, or } from "drizzle-orm";
import { db } from "../_lib/db.js";
import { requireAdmin } from "../_lib/auth.js";
import { articulo, renovarBlog } from "../_lib/lecturas.js";
import { waitUntil } from "@vercel/functions";
import { blogPosts, insertBlogPostSchema } from "../../shared/schema.js";
import { avisarIndexNow, urlsDeArticulo } from "../../shared/indexnow.js";

const porIdOSlug = (identifier: string) => or(eq(blogPosts.id, identifier), eq(blogPosts.slug, identifier));

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { slug: identifier } = req.query;

  if (!identifier || typeof identifier !== "string") {
    return res.status(400).json({ error: "Identifier (id or slug) is required" });
  }

  try {
    if (req.method === "GET") {
      const post = await articulo(identifier);

      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }
      return res.status(200).json(post);
    }

    if (req.method === "PATCH") {
      if (!requireAdmin(req, res)) return;
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      // El slug de antes: si cambia, también se avisa que la dirección vieja ya no existe.
      const [anterior] = await db.select({ slug: blogPosts.slug }).from(blogPosts).where(porIdOSlug(identifier));
      const [post] = await db
        .update(blogPosts)
        .set(validatedData)
        .where(or(eq(blogPosts.id, identifier), eq(blogPosts.slug, identifier)))
        .returning();
      
      if (!post) {
        console.error(`Vercel API: Post not found for update with identifier: ${identifier}`);
        return res.status(404).json({ 
          error: "Post not found",
          message: `No se encontró el artículo con ID o Slug: [${identifier}]`
        });
      }
      await renovarBlog(post.slug, anterior?.slug);
      waitUntil(avisarIndexNow(urlsDeArticulo(post.slug, anterior?.slug)));
      return res.status(200).json(post);
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      const [borrado] = await db.select({ slug: blogPosts.slug }).from(blogPosts).where(porIdOSlug(identifier));
      if (borrado) waitUntil(avisarIndexNow(urlsDeArticulo(borrado.slug)));
      await db
        .delete(blogPosts)
        .where(or(eq(blogPosts.id, identifier), eq(blogPosts.slug, identifier)));
      await renovarBlog(borrado?.slug);
      return res.status(204).send(null);
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("Blog API error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
