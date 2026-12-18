import Header from "../Header"
import DashboardCardCategori from '../../Components/DashboardCardCategori'
function Dashboard() {
    const data = [
        { id: 1, title: "Eletronik", terjual: 200, tersisa: 20 },
        { id: 2, title: "Kecantikan", terjual: 200, tersisa: 20 },
        { id: 3, title: "Bahan dapur", terjual: 200, tersisa: 20 },
        { id: 4, title: "Alat perkakas", terjual: 200, tersisa: 20 },

    ]

    const EletronicIC = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler stroke-blue-400 icons-tabler-outline icon-tabler-device-laptop">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M3 19l18 0" />
            <path d="M5 7a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1l0 -8" />
        </svg>
    )
    return (
        <div className="h-screen w-full bg-zinc-100">
            <Header title="Dashboard" desc="administrator" />
            <div className="pt-26  p-8 w-full h-screen">
                <div className="grid place-items-center grid-cols-2 gap-2">

                    {data.map((f, index) => (
                        <DashboardCardCategori key={index} title={f.title} terjual={f.terjual} tersisa={f.tersisa} icon={<EletronicIC />} />
                    ))}
                </div>
                <div className="h-12 w-full rounded-xl flex pl-4 items-center bg-blue-500 mt-3 shadow-lg shadow-blue-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon stroke-white icon-tabler icons-tabler-outline icon-tabler-users-cog">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
                        <path d="M3 21v-2c0 -2.209 1.791 -4 4 -4h4c.525 0 1.026 .101 1.485 .285" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        <path d="M21.001 19a2 2 0 0 1 -4 0a2 2 0 0 1 4 0" />
                        <path d="M19.001 15.5v1.5" />
                        <path d="M19.001 21v1.5" />
                        <path d="M22.032 17.25l-1.299 .75" />
                        <path d="M17.27 20l-1.3 .75" />
                        <path d="M15.97 17.25l1.3 .75" />
                        <path d="M20.733 20l1.3 .75" />
                    </svg>
                    <h1 className=" text-white pl-2  font-semibold text-[12px]">Informasi akun users</h1>
                    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right stroke-white absolute right-12">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M9 6l6 6l-6 6" />
                    </svg>
                    </div>

            </div>
        </div>
    )

}

export default Dashboard
