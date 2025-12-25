// src/app/User/all-reviewers/page.js
'use client'
import Image from 'next/image';

export default function AllReviewersPage() {
  // Data dummy reviewer (bisa diganti dengan data dari database nanti)
  const reviewers = [
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer1.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer2.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer3.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer4.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer5.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer6.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer7.jpg" },
    { name: "Fathan Gufron Amani", reviews: "Melakukan Review 3x", image: "/images/reviewer8.jpg" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header Biru */}
      <div className="bg-blue-900 text-white py-6 px-4">
        <h1 className="text-2xl font-bold text-center">Reviewer Website</h1>
        <p className="text-center mt-2">Daftar lengkap reviewer yang telah melakukan penilaian website sekolah</p>
      </div>

      {/* Grid Reviewer */}
      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {reviewers.map((reviewer, index) => (
            <div key={index} className="text-center p-4 rounded-lg hover:shadow-md transition">
              <Image
                src={reviewer.image}
                alt={reviewer.name}
                width={100}
                height={100}
                className="rounded-full mx-auto mb-3 border-2 border-blue-200"
              />
              <h3 className="font-semibold text-gray-800">{reviewer.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{reviewer.reviews}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-center my-8">
        <div className="flex space-x-2">
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`px-3 py-1 rounded-md ${
                page === 1
                  ? "bg-blue-100 text-blue-800"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}