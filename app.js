import express from "express";
import db from "#db/client";

const app = express();
export default app;

app.use(express.json());

app.get("/files", async (req, res, next) => {
  try {
    const sql = `
      SELECT
        files.*,
        folders.name AS folder_name
      FROM
        files
        JOIN folders ON files.folder_id = folders.id
    `;
    const { rows } = await db.query(sql);
    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

app.get("/folders", async (req, res, next) => {
  try {
    const { rows } = await db.query("SELECT * FROM folders");
    res.status(200).json(rows);
  } catch (err) {
    next(err);
  }
});

app.get("/folders/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const { rows: folderRows } = await db.query(
      "SELECT * FROM folders WHERE id = $1",
      [id]
    );
    const folder = folderRows[0];
    if (!folder) return res.sendStatus(404);

    const { rows: files } = await db.query(
      "SELECT * FROM files WHERE folder_id = $1",
      [id]
    );

    res.status(200).json({ ...folder, files });
  } catch (err) {
    next(err);
  }
});

app.post("/folders/:id/files", async (req, res, next) => {
  try {
    const folderId = Number(req.params.id);

    const { rows: folderRows } = await db.query(
      "SELECT * FROM folders WHERE id = $1",
      [folderId]
    );
    if (!folderRows[0]) return res.sendStatus(404);

    if (!req.body) return res.sendStatus(400);

    const { name, size } = req.body;
    if (name == null || size == null) return res.sendStatus(400);

    const { rows } = await db.query(
      `INSERT INTO files (name, size, folder_id)
       VALUES ($1, $2, $3)
       RETURNING *;`,
      [name, size, folderId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
});
