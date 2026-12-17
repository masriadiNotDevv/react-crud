import Navbar from '../Components/Navbar'
import Ic_kategori from '../Components/IconKategori'
import { IconSearch } from '../Components/Icons'
import KartuKategori from '../Components/KartuKategori'
import Bottombar from '../Components/Bottombar'
function Home() {

    return (
        <div className="h-screen w-full  bg-zinc-50 flex flex-col ">
            <Navbar />
            <div className="h-full w-full overflow-y-scroll bg-gray-100  p-8 ">

                <div className="p-4 bg-white shadow-xl rounded-xl w-full flex flex-col items-center">
                    <div className="h-14 flex w-full bg-blue-50 rounded-lg overflow-hidden">
                        <input
                            type="text"
                            placeholder='Cari nama barang...'
                            className="pl-4 w-full bg-transparent outline-none placeholder:text-gray-500 " />
                        <button type="button" className="px-4 flex items-center justify-center">
                            <IconSearch size={22} color="#3B82F6" />
                        </button>
                    </div>
                    <div className="grid grid-cols-3 grid-rows-2  gap-1 mt-1 ">
                        <Ic_kategori icon="elektronik" title="Elektronik" />
                        <Ic_kategori icon="dapur" title="Dapur" />
                        <Ic_kategori icon="fashion" title="Fashion" />
                        <Ic_kategori icon="olahraga" title="Olahraga" />
                    </div>
                </div>

                <div className=" place-items-center mb-20 gap-2 m-0 mt-7 grid grid-cols-2 grid-rows-3 h-min w-full">
                    <KartuKategori />
                    <KartuKategori />
                    <KartuKategori />
                    <KartuKategori />
                    <KartuKategori />
                </div>


            </div>
            <Bottombar /> 
        </div>
    )
}

export default Home
