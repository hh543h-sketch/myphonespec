import { Phone } from "../../../src/types";

interface Env {
  DB: D1Database;
}

export const onRequestPut: PagesFunction<Env, "id"> = async (context) => {
  const { DB } = context.env;
  const id = context.params.id as string;
  try {
    const updatedPhone = (await context.request.json()) as Phone;
    if (!updatedPhone || !updatedPhone.name) {
      return new Response(JSON.stringify({ error: "Invalid specifications properties." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const existing = await DB.prepare("SELECT id FROM phones WHERE id = ?").bind(id).first();
    if (!existing) {
      return new Response(JSON.stringify({ error: "Specification card not found." }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    await DB.prepare(`
      UPDATE phones 
      SET name = ?, brand = ?, price = ?, priceNumeric = ?, rating = ?, releaseDate = ?, image = ?, keySpecs = ?, specs = ?, pros = ?, cons = ?, verdict = ?
      WHERE id = ?
    `).bind(
      updatedPhone.name,
      updatedPhone.brand,
      updatedPhone.price,
      updatedPhone.priceNumeric,
      updatedPhone.rating,
      updatedPhone.releaseDate,
      updatedPhone.image,
      JSON.stringify(updatedPhone.keySpecs),
      JSON.stringify(updatedPhone.specs),
      JSON.stringify(updatedPhone.pros),
      JSON.stringify(updatedPhone.cons),
      updatedPhone.verdict,
      id
    ).run();

    return new Response(JSON.stringify({ ...updatedPhone, id }), {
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
    const existing = await DB.prepare("SELECT id FROM phones WHERE id = ?").bind(id).first();
    if (!existing) {
      return new Response(JSON.stringify({ error: "Phone specifications card not found." }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    await DB.prepare("DELETE FROM phones WHERE id = ?").bind(id).run();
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
