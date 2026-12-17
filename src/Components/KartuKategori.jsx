function KartuKategori({onClick}) {
    return (
        <div className="bg-white w-40 h-auto rounded-xl shadow-md overflow-hidden">
            <img
                src="https://placehold.co/320x200?text=Gambar+Produk"
                alt="Gambar produk"
                className="w-full h-24 object-cover"
            />
            <div className="p-3">
                <h2 className="font-semibold text-sm">Nama Produk</h2>
                <p className="text-blue-600 font-bold text-sm mt-1">Rp150.000</p>
                <p className="text-gray-500 text-xs mt-2 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 5h16M4 5v14h16V5M8 3v4m8-4v4M4 10h16" />
                    </svg>
                    Terbooking: 8
                </p>
                <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M6 7h12l1 14H5L6 7Zm3 0V5a3 3 0 0 1 6 0v2" />
                    </svg>
                    Terjual: 24
                </p>
                <p className="text-gray-500 text-xs mt-1 flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
                        <path d="m12 12 8-4.5M12 12v9m0-9L4 7.5" />
                    </svg>
                    Stok tersisa: 12
                </p>
                <button onClick={() => onClick()} className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs rounded-md py-2 mt-3 flex items-center justify-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                    Lihat Detail
                </button>
            </div>
        </div>
    )
}

export default KartuKategori