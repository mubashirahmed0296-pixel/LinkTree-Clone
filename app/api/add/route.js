import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  const body = await request.json();

  const client = await clientPromise;
  const db = client.db("bittree");
  const collection = db.collection("links");

  // Normalize handle
  const handle = typeof body.handle === "string" ? body.handle.trim() : "";

  // 1) If handle already exists → stop (do NOT check links)
  const existing = await collection.findOne({ handle });
  if (existing) {
    return Response.json(
      { success: false, error: true, message: "This Bittree already exists!", result: null },
      { status: 409 }
    );
  }

  // 2) Only for new handles: require at least one *valid* link
  const links = Array.isArray(body.links) ? body.links : [];
  const validLinks = links.filter(
    (l) =>
      l &&
      typeof l.link === "string" &&
      l.link.trim() !== "" &&
      typeof l.linktext === "string" &&
      l.linktext.trim() !== ""
  );

  if (validLinks.length === 0) {
    return Response.json(
      {
        success: false,
        error: true,
        exists: false,
        message: "Please add at least one link before creating your Bittree!",
        result: null,
      },
      { status: 400 }
    );
  }

  // 3) Insert sanitized doc (avoid storing empty link objects)
  const doc = {
    handle,
    links: validLinks,
    pic: typeof body.pic === "string" ? body.pic : "",
    desc: typeof body.desc === "string" ? body.desc : "",
    createdAt: new Date(),
  };

  const result = await collection.insertOne(doc);

  return Response.json(
    { success: true, error: false, message: "Your Bittree has been generated!", result },
    { status: 201 }
  );
}
