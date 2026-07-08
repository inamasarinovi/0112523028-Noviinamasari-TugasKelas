import { getToken } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export type Prodi = {
  id: number;
  nama_prodi: string;
};

export type Mahasiswa = {
  id: number;
  nim: string;
  nama: string;
  prodi_id: number;
  nama_prodi: string;
  angkatan: number;
  foto?: string | null;
};

export async function getAllProdi() {
  const response = await fetch(`${API_URL}/prodi`);
  const result = await response.json();

  if (!response.ok) throw new Error(result.message || "Gagal mengambil prodi");
  return result;
}

export async function getMahasiswa(params: {
  search?: string;
  prodi_id?: string;
  page?: number;
  limit?: number;
}) {
  const token = getToken();

  const query = new URLSearchParams();

  if (params.search) query.set("search", params.search);
  if (params.prodi_id) query.set("prodi_id", params.prodi_id);
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));

  const response = await fetch(`${API_URL}/mahasiswa?${query.toString()}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Gagal mengambil data mahasiswa");

  return result;
}

export async function createMahasiswa(formData: FormData) {
  const token = getToken();

  const response = await fetch(`${API_URL}/mahasiswa`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Gagal menambah mahasiswa");
  return result;
}

export async function updateMahasiswa(id: number, formData: FormData) {
  const token = getToken();

  const response = await fetch(`${API_URL}/mahasiswa/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Gagal memperbarui mahasiswa");
  return result;
}

export async function deleteMahasiswa(id: number) {
  const token = getToken();

  const response = await fetch(`${API_URL}/mahasiswa/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Gagal menghapus mahasiswa");
  return result;
}