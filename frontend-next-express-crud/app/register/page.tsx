"use client";

import { useState } from "react";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (!name || !email || !password) {
            setError("Nama, email, dan password wajib diisi");
            return;
        }

        if (password.length < 6) {
            setError("Password minimal 6 karakter");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ name, email, password }),
                }
            );

            const result = await response.json();

            if (!response.ok) {
                setError(result.message || "Registrasi gagal");
                return;
            }

            setMessage("Registrasi berhasil. Silakan login.");
            setName("");
            setEmail("");
            setPassword("");

            setTimeout(() => {
                window.location.href = "/login";
            }, 1200);
        } catch (error) {
            setError("Terjadi kesalahan saat registrasi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

                {message && (
                    <div className="mb-4 rounded-lg bg-green-100 text-green-700 px-4 py-3">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="mb-4 rounded-lg bg-red-100 text-red-700 px-4 py-3">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block font-semibold mb-2">Nama</label>
                        <input
                            type="text"
                            placeholder="Masukkan nama"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            placeholder="Masukkan email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-2">Password</label>
                        <input
                            type="password"
                            placeholder="Minimal 6 karakter"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl px-4 py-3"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold px-4 py-3 rounded-xl"
                    >
                        {loading ? "Memproses..." : "Register"}
                    </button>
                </form>

                <p className="text-sm text-center mt-4">
                    Sudah punya akun?{" "}
                    <a href="/login" className="text-blue-600 font-semibold">
                        Login
                    </a>
                </p>
            </div>
        </main>
    );
}