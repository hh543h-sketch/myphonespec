import { Phone } from "../../src/types";

interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  try {
    const { results } = await DB.prepare("SELECT * FROM phones").all();
    
    const parsed = results.map((row: any) => ({
      ...row,
      keySpecs: typeof row.keySpecs === "string" ? JSON.parse(row.keySpecs) : row.keySpecs || [],
      specs: typeof row.specs === "string" ? JSON.parse(row.specs) : row.specs || {},
      pros: typeof row.pros === "string" ? JSON.parse(row.pros) : row.pros || [],
      cons: typeof row.cons === "string" ? JSON.parse(row.cons) : row.cons || []
    }));
    
    return new Response(JSON.stringify(parsed), {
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
    const newPhone = (await context.request.json()) as Phone;
    if (!newPhone || !newPhone.id || !newPhone.name) {
      return new Response(JSON.stringify({ error: "Invalid specifications data provided." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const existing = await DB.prepare("SELECT id FROM phones WHERE id = ?").bind(newPhone.id).first();

    if (existing) {
      await DB.prepare(`
        UPDATE phones 
        SET name = ?, brand = ?, price = ?, priceNumeric = ?, rating = ?, releaseDate = ?, image = ?, keySpecs = ?, specs = ?, pros = ?, cons = ?, verdict = ?
        WHERE id = ?
      `).bind(
        newPhone.name,
        newPhone.brand,
        newPhone.price,
        newPhone.priceNumeric,
        newPhone.rating,
        newPhone.releaseDate,
        newPhone.image,
        JSON.stringify(newPhone.keySpecs),
        JSON.stringify(newPhone.specs),
        JSON.stringify(newPhone.pros),
        JSON.stringify(newPhone.cons),
        newPhone.verdict,
        newPhone.id
      ).run();
    } else {
      await DB.prepare(`
        INSERT INTO phones (id, name, brand, price, priceNumeric, rating, releaseDate, image, keySpecs, specs, pros, cons, verdict)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        newPhone.id,
        newPhone.name,
        newPhone.brand,
        newPhone.price,
        newPhone.priceNumeric,
        newPhone.rating,
        newPhone.releaseDate,
        newPhone.image,
        JSON.stringify(newPhone.keySpecs),
        JSON.stringify(newPhone.specs),
        JSON.stringify(newPhone.pros),
        JSON.stringify(newPhone.cons),
        newPhone.verdict
      ).run();
    }

    return new Response(JSON.stringify(newPhone), {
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
