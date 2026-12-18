
function DashboardCardCategori({ icon, title, terjual, tersisa }) {
    return (
        <div className="h-min w-40 relative mp-2 p-2 bg-white rounded-xl shadow-lg">
            <div className="flex mb-1 bg-blue-50 rounded-xl items-center">
                <div className="bg-blue-100 w-8 rounded-lg  h-8 flex justify-center items-center ">
                    {icon}
                </div>
                <h1 className="text-[14px] text-blue-400 pl-2 font-black">{title}</h1>
            </div>
            <h1 className="font-thin text-zinc-800 text-[12px]">Tersisa <strong className="font-bold"> {tersisa}</strong></h1>
            <h1 className="font-thin text-zinc-800 text-[12px]">Terjual <strong className="font-bold"> {terjual}</strong></h1>
            <div className="w-full mt-3 h-8 rounded-xl justify-center items-center bg-blue-500 flex ">
                <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="white" className="icon icon-tabler icons-tabler-filled icon-tabler-circle-plus-minus">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M12 22a10 10 0 1 1 0 -20a10 10 0 1 1 0 20m3 -13h-2v-2a1 1 0 0 0 -2 0v2h-2a1 1 0 0 0 0 2h2v2a1 1 0 0 0 2 0v-2h2a1 1 0 0 0 0 -2zm0 6h-6a1 1 0 0 0 0 2h6a1 1 0 0 0 0 -2z" />
                </svg>  
                <h1 className="text-white font-semibold text-[10px] pl-2 ">Edit stok</h1>
            </div>
        </div>
    )
}

export default DashboardCardCategori