import Navbar from '../Components/Navbar'
import {useNavigate} from 'react-router-dom'
import Ic_kategori from '../Components/IconKategori'
import { IconSearch } from '../Components/Icons'
import KartuKategori from '../Components/KartuKategori'
import Bottombar from '../Components/Bottombar'
import DetailBarang from './DetailBarang'

function Home() {
    const navigate = useNavigate() 
    function detailTrigger(f) {
        navigate(`/detail_barang/${f.id}`)
    }

    const data = [
    {id : 1, nama : "laptop", harga : 120000, stok : 12, terjual : 5, terbooking : 1 },
    {id : 2, nama : "keyboard", harga : 100000, stok : 32, terjual : 5, terbooking : 2 },
    {id : 3, nama : "Mouse", harga : 5000, stok : 7, terjual : 5, terbooking : 42 },
    {id : 4, nama : "USB Router", harga : 100000, stok : 43, terjual : 5, terbooking : 62 },
    {id : 5, nama : "cas laptop", harga : 120000, stok : 76, terjual : 5, terbooking : 92 }
    ]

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
                   {data.map((f, index) => (
                       <KartuKategori key={index} title={f.nama} onClick={() => detailTrigger(f)} />
                   ))}
                   
                </div>


            </div>
            <Bottombar /> 
        </div>
    )
}

export default Home
