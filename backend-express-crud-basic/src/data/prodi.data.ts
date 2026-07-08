import db from "../config/database";

export async function getAllProdi() {
  const [rows] = await db.query(
    "SELECT id, nama_prodi FROM prodi ORDER BY nama_prodi ASC"
  );

  return rows;
}