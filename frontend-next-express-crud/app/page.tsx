import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-bold mb-4">Tugas CRUD Mahasiswa</h1>
        <p className="text-gray-600 mb-6">
          Klik tombol di bawah untuk membuka halaman manajemen mahasiswa.
        </p>

        <Link href="/mahasiswa">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl">
            Buka Halaman Mahasiswa
          </button>
        </Link>
      </div>
    </main>
  );
}