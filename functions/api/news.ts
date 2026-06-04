import { NewsArticle } from "../../src/types";

interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  try {
    const { results } = await DB.prepare("SELECT * FROM news ORDER BY id DESC").all();
    return new Response(JSON.stringify(results), {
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

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  try {
    const newArt = (await context.request.json()) as NewsArticle;
    if (!newArt || !newArt.id || !newArt.title) {
      return new Response(JSON.stringify({ error: "Invalid leak article description provided." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const existing = await DB.prepare("SELECT id FROM news WHERE id = ?").bind(newArt.id).first();

    if (existing) {
      await DB.prepare(`
        UPDATE news 
        SET title = ?, summary = ?, content = ?, date = ?, author = ?, category = ?, image = ?
        WHERE id = ?
      `).bind(
        newArt.title,
        newArt.summary,
        newArt.content,
        newArt.date,
        newArt.author,
        newArt.category,
        newArt.image,
        newArt.id
      ).run();
    } else {
      await DB.prepare(`
        INSERT INTO news (id, title, summary, content, date, author, category, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        newArt.id,
        newArt.title,
        newArt.summary,
        newArt.content,
        newArt.date,
        newArt.author,
        newArt.category,
        newArt.image
      ).run();
    }

    return new Response(JSON.stringify(newArt), {
      status: 201,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
