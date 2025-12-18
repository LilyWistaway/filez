import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const folders = [{ name: "Work" }, { name: "Personal" }, { name: "Archive" }];

  for (const folder of folders) {
    await db.query(`INSERT INTO folders (name) VALUES ($1)`, [folder.name]);
  }

  const { rows } = await db.query(`SELECT id, name FROM folders`);

  for (const folder of rows) {
    for (let i = 1; i <= 5; i++) {
      await db.query(
        `INSERT INTO files (name, size, folder_id)
         VALUES ($1, $2, $3)`,
        [`${folder.name}-file-${i}`, i * 100, folder.id]
      );
    }
  }
}
