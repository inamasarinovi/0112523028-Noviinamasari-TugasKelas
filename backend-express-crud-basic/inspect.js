const mysql = require("mysql2/promise");
require("dotenv").config();

async function run() {
  const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  try {
    const [prodi] = await db.query("SELECT * FROM prodi");
    console.log("PRODI ROWS:");
    console.table(prodi);

    const [mahasiswa] = await db.query("SELECT * FROM mahasiswa");
    console.log("MAHASISWA ROWS:");
    console.table(mahasiswa);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await db.end();
  }
}

run();
