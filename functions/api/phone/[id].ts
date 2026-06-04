interface Env {
  DB: D1Database;
}

export const onRequestGet: PagesFunction<Env, "id"> = async (context) => {
  const { DB } = context.env;
  const id = context.params.id as string;
  try {
    const phone = await DB.prepare("SELECT * FROM phones WHERE id = ?").bind(id).first();
    if (!phone) {
      return new Response(JSON.stringify({ error: "Phone specifications not found." }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }

    const parsed = {
      ...phone,
      keySpecs: typeof phone.keySpecs === "string" ? JSON.parse(phone.keySpecs) : phone.keySpecs || [],
      specs: typeof phone.specs === "string" ? JSON.parse(phone.specs) : phone.specs || {},
      pros: typeof phone.pros === "string" ? JSON.parse(phone.pros) : phone.pros || [],
      cons: typeof phone.cons === "string" ? JSON.parse(phone.cons) : phone.cons || []
    };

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
