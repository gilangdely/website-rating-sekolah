// src/app/User/page.js
'use client';

import Link from 'next/link';
import { redirect } from 'next/navigation';
import Image from 'next/image';


export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          TEMUKAN SEKOLAH TERBAIK DI DAERAHMU!
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Platform rating sekolah terpercaya untuk membantu Anda menemukan sekolah terbaik.
        </p>
        <Link 
          href="/user/all-rankings" 
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
        >
          Lihat Ranking Sekolah
        </Link>
      </div>

      {/* Top Ranking Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Top Ranking Website Sekolah
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Logo Sekolah</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800">SMK Negeri 1 Purwokerto</h3>
              <p className="text-sm text-gray-500 mt-1">Kab. Banyumas</p>
              <div className="flex items-center mt-2">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
                  #1
                </span>
                <span className="ml-2 text-yellow-500">★ 4.9 / 5</span>
              </div>
              <Link 
                href="/user/all-rankings" 
                className="mt-4 w-full block bg-blue-500 text-white py-2 rounded-md text-sm hover:bg-blue-600 text-center"
              >
                Lihat Detail
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Logo Sekolah</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800">SMA Negeri 2 Purwokerto</h3>
              <p className="text-sm text-gray-500 mt-1">Kab. Banyumas</p>
              <div className="flex items-center mt-2">
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded">
                  #2
                </span>
                <span className="ml-2 text-yellow-500">★ 4.8 / 5</span>
              </div>
              <Link 
                href="/user/all-rankings" 
                className="mt-4 w-full block bg-blue-500 text-white py-2 rounded-md text-sm hover:bg-blue-600 text-center"
              >
                Lihat Detail
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500">Logo Sekolah</span>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-800">SMP Negeri 3 Purwokerto</h3>
              <p className="text-sm text-gray-500 mt-1">Kab. Banyumas</p>
              <div className="flex items-center mt-2">
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded">
                  #3
                </span>
                <span className="ml-2 text-yellow-500">★ 4.7 / 5</span>
              </div>
              <Link 
                href="/user/all-rankings" 
                className="mt-4 w-full block bg-blue-500 text-white py-2 rounded-md text-sm hover:bg-blue-600 text-center"
              >
                Lihat Detail
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Reviewer Section */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Reviewer Website
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Reviewer 1 */}
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
              <span className="text-gray-500">Foto</span>
            </div>
            <h3 className="font-bold text-gray-800">Fathan Gufron Amrani</h3>
            <p className="text-sm text-gray-500">Mahasiswa Informatika</p>
            <p className="text-xs text-gray-400 mt-1">“Website ini sangat membantu saya...”</p>
          </div>

          {/* Reviewer 2 */}
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
              <span className="text-gray-500">Foto</span>
            </div>
            <h3 className="font-bold text-gray-800">Fathan Gufron Amrani</h3>
            <p className="text-sm text-gray-500">Mahasiswa Informatika</p>
            <p className="text-xs text-gray-400 mt-1">“Desainnya bersih dan mudah digunakan.”</p>
          </div>

          {/* Reviewer 3 */}
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 flex items-center justify-center">
              <span className="text-gray-500">Foto</span>
            </div>
            <h3 className="font-bold text-gray-800">Fathan Gufron Amrani</h3>
            <p className="text-sm text-gray-500">Mahasiswa Informatika</p>
            <p className="text-xs text-gray-400 mt-1">“Informasi sekolah sangat lengkap...”</p>
          </div>
        </div>
      </div>

      {/* Link "Lihat Semua Review" */}
      <div className="text-center mt-8">
        <Link href="/user/all-reviewers" className="text-blue-600 hover:text-blue-800 font-medium">
          Lihat Semua Reviewer →
        </Link>
        <br />
        <Link href="/user/all-rankings" className="text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block">
          Lihat Semua Ranking →
        </Link>
      </div>
    </div>
  );
}