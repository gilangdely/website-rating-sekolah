// src/app/User/school-detail/[id]/page.js
'use client'
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Data dummy — bisa diganti dengan data dari API nanti
const schools = [
  { id: 1, name: "SMP Negeri 1 Purwokerto", logo: "/images/school1.jpg", rank: 3, website: "https://smpn1purwokerto.sch.id", rating: 4.5, reviews: 0, totalReviews: 3 },
  { id: 2, name: "SMKN 1 Purwokerto", logo: "/images/school2.jpg", rank: 1, website: "https://smkn1purwokerto.sch.id", rating: 4.7, reviews: 2, totalReviews: 3 },
  { id: 3, name: "SMA Negeri 2 Purwokerto", logo: "/images/school3.jpg", rank: 2, website: "https://sman2purwokerto.sch.id", rating: 4.8, reviews: 3, totalReviews: 3 },
];

export default function SchoolDetailPage({ params }) {
  const { id } = params; // Ambil ID dari URL

  // Cari sekolah berdasarkan ID
  const school = schools.find(s => s.id === parseInt(id));

  if (!school) {
    notFound(); // Jika tidak ditemukan, tampilkan 404
  }

  return (
    <div className="min-h-screen bg-white p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold text-gray-800">Detail Ranking Website</h1>
      </div>

      {/* Konten Utama */}
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
        {/* Nama Sekolah + Verifikasi */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">{school.name}</h2>
          <span className="text-blue-600 text-xl">✅</span>
        </div>

        {/* Logo Sekolah */}
        <div className="flex justify-center mb-4">
          <Image
            src={school.logo}
            alt={school.name}
            width={200}
            height={200}
            className="rounded-lg"
          />
        </div>

        {/* Badge Top Ranking */}
        <div className="flex justify-center mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            school.rank === 1 ? 'bg-blue-100 text-blue-800' :
            school.rank === 2 ? 'bg-green-100 text-green-800' :
            school.rank === 3 ? 'bg-purple-100 text-purple-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            Top Ranking {school.rank}
          </span>
        </div>

        {/* Link Website & Rating */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">Link Website: <a href={school.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{school.website}</a></p>
          <div className="flex items-center mt-1">
            <span className="text-yellow-500">★ {school.rating} / 5.0</span>
            <span className="ml-2 text-xs text-gray-500">({school.reviews}/{school.totalReviews})</span>
          </div>
        </div>

        {/* Tombol Kembali */}
        <div className="flex justify-center">
          <button
            onClick={() => window.history.back()}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}