"use client";

import { BACKEND_URL, Mahasiswa } from "@/lib/api";

type Props = {
  mahasiswa: Mahasiswa[];
  onEdit: (item: Mahasiswa) => void;
  onDelete: (id: number) => Promise<void>;
  currentPage?: number;
  limit?: number;
};

export default function MahasiswaTable({
  mahasiswa,
  onEdit,
  onDelete,
  currentPage = 1,
  limit = 10,
}: Props) {
  if (mahasiswa.length === 0) {
    return <p>Belum ada data mahasiswa.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-gray-300 mt-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2">No</th>
            <th className="border border-gray-300 px-4 py-2">Foto</th>
            <th className="border border-gray-300 px-4 py-2">NIM</th>
            <th className="border border-gray-300 px-4 py-2">Nama</th>
            <th className="border border-gray-300 px-4 py-2">Prodi</th>
            <th className="border border-gray-300 px-4 py-2">Angkatan</th>
            <th className="border border-gray-300 px-4 py-2">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {mahasiswa.map((item, index) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="border border-gray-300 px-4 py-2 text-center">
                {(currentPage - 1) * limit + index + 1}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={
                    item.foto
                      ? `${BACKEND_URL}/uploads/mahasiswa/${item.foto}`
                      : "/avatar-placeholder.png"
                  }
                  alt={item.nama}
                  width={48}
                  height={48}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    margin: "0 auto",
                  }}
                />
              </td>
              <td className="border border-gray-300 px-4 py-2">{item.nim}</td>
              <td className="border border-gray-300 px-4 py-2">{item.nama}</td>
              <td className="border border-gray-300 px-4 py-2">
                {item.nama_prodi}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-center">
                {item.angkatan}
              </td>
              <td className="border border-gray-300 px-4 py-2">
                <div className="flex gap-2 justify-center">
                  <button
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                    onClick={() => onEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg"
                    onClick={() => onDelete(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}