import { NewsArticle } from "../../../src/types";

interface Env {
  DB: D1Database;
}

export const onRequestPut: PagesFunction<Env, "id"> = async (context) => {
  const { DB } = context.env;
  const id = context.params.id as string;
  try {
    const updatedArt = (await context.request.json()) as NewsArticle;
    if (!updatedArt || !updatedArt.title) {
      return new Response(JSON.stringify({ error: "Invalid article information." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const existing = await DB.prepare("SELECT id FROM news WHERE id = ?").bind(id).first();
    if (!existing) {
      return new Response(JSON.stringify({ error: "Article not found." }), {
        status: 444,
        headers: { "Content-Type": "application/json" }
      });
    }

    await DB.prepare(`
      UPDATE news 
      SET title = ?, summary = ?, content = ?, date = ?, author = ?, category = ?, image = ?
      WHERE id = ?
    `).bind(
      updatedArt.title,
      updatedArt.summary,
      updatedArt.content,
      updatedArt.date,
      updatedArt.author,
      updatedArt.category,
      updatedArt.image,
      id
    ).run();

    return new Response(JSON.stringify({ ...updatedArt, id }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

export const onRequestDelete: PagesFunction<Env, "id"> = async (context) => {
  const { DB } = context.env;
  const id = context.params.id as string;
  try {
    const existing = await DB.prepare("SELECT id FROM news WHERE id = ?").bind(id).first();
    if (!existing) {
      return new Response(JSON.stringify({ error: "Leak post not found." }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    await DB.prepare("DELETE FROM news WHERE id = ?").bind(id).run();
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
