"use client";

import { useEffect, useState } from "react";
import MahasiswaForm from "@/components/MahasiswaForm";
import MahasiswaTable from "@/components/MahasiswaTable";
import {
  createMahasiswa,
  deleteMahasiswa,
  getAllProdi,
  getMahasiswa,
  Mahasiswa,
  Prodi,
  updateMahasiswa,
} from "@/lib/api";
import { getToken, getUser, logout } from "@/lib/auth";

export default function MahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState<Mahasiswa | null>(null);
  const [prodiList, setProdiList] = useState<Prodi[]>([]);
  const [currentUserName, setCurrentUserName] = useState("");

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [prodiId, setProdiId] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPage, setTotalPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const token = getToken();
    const user = getUser();

    if (!token) {
      window.location.href = "/login";
      return;
    }

    if (user) {
      setCurrentUserName(user.name);
    }

    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError("");

        const [prodiResult, mahasiswaResult] = await Promise.all([
          getAllProdi(),
          getMahasiswa({
            search,
            prodi_id: prodiId,
            page,
            limit,
          }),
        ]);

        setProdiList(prodiResult.data || []);
        setMahasiswa(mahasiswaResult.data || []);
        setTotalPage(mahasiswaResult.meta?.totalPage || 1);
        setTotal(mahasiswaResult.meta?.total || 0);
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Gagal mengambil data";

        setError(errorMessage);

        if (
          errorMessage.toLowerCase().includes("token") ||
          errorMessage.toLowerCase().includes("401")
        ) {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadMahasiswa = async (
    searchVal = search,
    prodiVal = prodiId,
    pageVal = page
  ) => {
    try {
      setLoading(true);
      setError("");

      const result = await getMahasiswa({
        search: searchVal,
        prodi_id: prodiVal,
        page: pageVal,
        limit,
      });

      setMahasiswa(result.data || []);
      setTotalPage(result.meta?.totalPage || 1);
      setTotal(result.meta?.total || 0);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Gagal mengambil data mahasiswa";

      setError(errorMessage);

      if (
        errorMessage.toLowerCase().includes("token") ||
        errorMessage.toLowerCase().includes("401")
      ) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    loadMahasiswa(search, prodiId, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSearch = async () => {
    setPage(1);
    await loadMahasiswa(search, prodiId, 1);
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      setMessage("");
      setError("");

      if (selectedMahasiswa) {
        await updateMahasiswa(selectedMahasiswa.id, formData);
        setMessage("Data mahasiswa berhasil diperbarui");
      } else {
        await createMahasiswa(formData);
        setMessage("Data mahasiswa berhasil ditambahkan");
      }

      setSelectedMahasiswa(null);
      await loadMahasiswa(search, prodiId, page);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Gagal menyimpan data";

      setError(errorMessage);

      if (
        errorMessage.toLowerCase().includes("token") ||
        errorMessage.toLowerCase().includes("401")
      ) {
        logout();
      }
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm("Yakin ingin menghapus data ini?");
    if (!confirmed) return;

    try {
      setMessage("");
      setError("");

      await deleteMahasiswa(id);
      setMessage("Data mahasiswa berhasil dihapus");

      await loadMahasiswa(search, prodiId, page);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Gagal menghapus data";

      setError(errorMessage);

      if (
        errorMessage.toLowerCase().includes("token") ||
        errorMessage.toLowerCase().includes("401")
      ) {
        logout();
      }
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-3xl font-bold">CRUD Data Mahasiswa</h1>
          {currentUserName && (
            <p className="text-gray-600 mt-1">Login sebagai: {currentUserName}</p>
          )}
        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-3 rounded-xl"
        >
          Logout
        </button>
      </div>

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

      <MahasiswaForm
        prodiList={prodiList}
        selectedMahasiswa={selectedMahasiswa}
        onSubmitData={handleSubmit}
        onCancelEdit={() => setSelectedMahasiswa(null)}
      />

      <section className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <h2 className="text-xl font-bold mb-4">Daftar Mahasiswa</h2>

        <div className="flex flex-wrap gap-3 mb-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Cari NIM atau nama..."
            className="border border-gray-300 rounded-xl px-4 py-3 min-w-[220px] flex-1"
          />

          <select
            value={prodiId}
            onChange={(e) => setProdiId(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 min-w-[200px]"
          >
            <option value="">Semua Prodi</option>
            {prodiList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama_prodi}
              </option>
            ))}
          </select>

          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl"
          >
            Cari
          </button>
        </div>

        {loading ? (
          <p>Memuat data...</p>
        ) : (
          <MahasiswaTable
            mahasiswa={mahasiswa}
            onEdit={setSelectedMahasiswa}
            onDelete={handleDelete}
            currentPage={page}
            limit={limit}
          />
        )}

        <div className="flex items-center gap-3 mt-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Previous
          </button>

          <span>
            Halaman <strong>{page}</strong> dari <strong>{totalPage}</strong> ({total} data)
          </span>

          <button
            disabled={page >= totalPage}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 rounded-lg border disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </section>
    </main>
  );
}