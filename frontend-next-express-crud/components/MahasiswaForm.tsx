"use client";

import { useEffect, useState } from "react";
import { Mahasiswa, Prodi } from "@/lib/api";

type FormDataType = {
  nim: string;
  nama: string;
  prodi_id: string;
  angkatan: string;
};

type MahasiswaFormProps = {
  prodiList?: Prodi[];
  selectedMahasiswa?: Mahasiswa | null;
  onSubmitData?: (data: FormData) => Promise<void> | void;
  onCancelEdit?: () => void;
};

export default function MahasiswaForm({
  prodiList = [],
  selectedMahasiswa = null,
  onSubmitData,
  onCancelEdit,
}: MahasiswaFormProps) {
  const [form, setForm] = useState<FormDataType>({
    nim: "",
    nama: "",
    prodi_id: "",
    angkatan: "",
  });

  const [foto, setFoto] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({
        nim: selectedMahasiswa.nim,
        nama: selectedMahasiswa.nama,
        prodi_id: String(selectedMahasiswa.prodi_id),
        angkatan: String(selectedMahasiswa.angkatan),
      });
      setFoto(null);
    } else {
      setForm({
        nim: "",
        nama: "",
        prodi_id: "",
        angkatan: "",
      });
      setFoto(null);
    }
  }, [selectedMahasiswa]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFoto(e.target.files[0]);
    }
  };

  const resetForm = () => {
    setForm({
      nim: "",
      nama: "",
      prodi_id: "",
      angkatan: "",
    });
    setFoto(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.nim || !form.nama || !form.prodi_id || !form.angkatan) {
      alert("Semua field wajib diisi kecuali foto.");
      return;
    }

    const formData = new FormData();
    formData.append("nim", form.nim);
    formData.append("nama", form.nama);
    formData.append("prodi_id", form.prodi_id);
    formData.append("angkatan", form.angkatan);

    if (foto) {
      formData.append("foto", foto);
    }

    try {
      setLoading(true);

      if (onSubmitData) {
        await onSubmitData(formData);
      }

      resetForm();
    } catch (error) {
      console.error("Gagal submit:", error);
      alert("Gagal menyimpan data mahasiswa.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md space-y-6"
    >
      <h2 className="text-xl font-bold">
        {selectedMahasiswa ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-semibold mb-2">NIM</label>
          <input
            type="text"
            name="nim"
            value={form.nim}
            onChange={handleChange}
            placeholder="2201001"
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Nama</label>
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Nama mahasiswa"
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
        </div>

        <div>
          <label className="block font-semibold mb-2">Prodi</label>
          <select
            name="prodi_id"
            value={form.prodi_id}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          >
            <option value="">-- Pilih Prodi --</option>
            {prodiList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama_prodi}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-2">Angkatan</label>
          <input
            type="number"
            name="angkatan"
            value={form.angkatan}
            onChange={handleChange}
            placeholder="2026"
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block font-semibold mb-2">Foto</label>
          <input
            type="file"
            name="foto"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
          />
          {selectedMahasiswa?.foto && !foto && (
            <p className="text-sm text-gray-500 mt-2">
              Foto lama: {selectedMahasiswa.foto}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        {selectedMahasiswa && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancelEdit?.();
            }}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-xl"
          >
            Batal
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold px-6 py-3 rounded-xl"
        >
          {loading
            ? "Menyimpan..."
            : selectedMahasiswa
              ? "Update"
              : "Simpan"}
        </button>
      </div>
    </form>
  );
}