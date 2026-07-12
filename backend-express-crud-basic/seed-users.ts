/**
 * Script untuk generate hash bcrypt akun uji
 * Jalankan dengan: npx ts-node seed-users.ts
 */

import bcrypt from "bcrypt";
import db from "./src/config/database";

async function seedUsers() {
    const users = [
        {
            name: "Administrator",
            email: "admin@kampus.ac.id",
            password: "Password123",
            role: "admin",
        },
        {
            name: "Operator Kampus",
            email: "operator@kampus.ac.id",
            password: "Password123",
            role: "operator",
        },
        {
            name: "Viewer Kampus",
            email: "viewer@kampus.ac.id",
            password: "Password123",
            role: "viewer",
        },
    ];

    console.log("Memulai proses seed user...\n");

    try {
        for (const user of users) {
            // Cek apakah email sudah ada
            const [existing]: any = await db.query(
                "SELECT id FROM users WHERE email = ?",
                [user.email]
            );

            if (existing.length > 0) {
                console.log(`[SKIP] ${user.email} sudah ada di database`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(user.password, 10);

            await db.query(
                "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                [user.name, user.email, hashedPassword, user.role]
            );

            console.log(`[OK] User ${user.role} dibuat: ${user.email}`);
        }
        console.log("\nSeed selesai!");
    } catch (err) {
        console.error("Error during seeding:", err);
    } finally {
        process.exit(0);
    }
}

seedUsers();
