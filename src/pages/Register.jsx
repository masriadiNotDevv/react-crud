import { IconLock, IconMail, IconPhone, IconProfile } from "../Components/Icons"
import { useState } from "react"
function Register() {

    const [data, setData] = useState({
        username : "",
        email : "",
        number : "",
        password : "",
    })
    async function registerHandler() {
        const req = await fetch("http://localhost:3000/register", {
            method : "POST",
            headers :
                {"Content-Type" : "application/json",},
            body : JSON.stringify({
                username : data.username,
                email : data.email,
                number : data.number,
                password : data.password

            })
        })
        const res = await req.json()
        alert(res.msg)

    }
    return (
        <div className="bg-zinc-100 w-full min-h-screen flex flex-col justify-center items-center py-8">
            <div className="h-min w-80 flex flex-col items-center bg-white rounded-2xl shadow-lg p-8">
                <svg xmlns="http://www.w3.org/2000/svg" width={34} height={34} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"  className=" stroke-blue-400 icon icon-tabler icons-tabler-outline icon-tabler-door">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M14 12v.01" />
                    <path d="M3 21h18" />
                    <path d="M6 21v-16a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v16" />
                </svg>
                <h1 className="font-semibold text-blue-400">
                    Buat akun
                    </h1>
                <h1 className="font-thin text-[15px] text-center w-64 justify-center text-zinc-500 mt-[-5px]">
                    buat akun baru dan langsung masuk ke sistem
                    </h1>

                <form className="mt-4 w-full space-y-3" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="mb-1 block text-xs font-medium text-zinc-700" htmlFor="register_username">
                            Username
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                <IconProfile size={16} color="#94A3B8" />
                            </span>
                            <input
                                id="register_username"
                                value={data.username}
                                onChange={e =>setData((prev) => ({
                                    ...prev,
                                    username : e.target.value,
                                }))}
                                type="text"
                                placeholder="username"
                                className="w-full rounded-lg border border-zinc-300 pl-9 pr-3 py-2 text-xs text-zinc-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-zinc-700" htmlFor="register_email">
                            Email
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                <IconMail size={16} color="#94A3B8" />
                            </span>
                            <input
                                id="register_email"
                                value={data.email}
                                onChange={e =>setData((prev) => ({
                                    ...prev,
                                    email : e.target.value,
                                }))}
                                type="email"
                                placeholder="nama@email.com"
                                className="w-full rounded-lg border border-zinc-300 pl-9 pr-3 py-2 text-xs text-zinc-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-zinc-700" htmlFor="register_nomor_telepon">
                            Nomor Telepon
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                <IconPhone size={16} color="#94A3B8" />
                            </span>
                            <input
                                id="register_nomor_telepon"
                                value={data.number}
                                onChange={e => setData((prev) => ({
                                    ...prev,
                                    number: e.target.value,
                                }))}
                                type="tel"
                                placeholder="08xxxxxxxxxx"
                                className="w-full rounded-lg border border-zinc-300 pl-9 pr-3 py-2 text-xs text-zinc-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-zinc-700" htmlFor="register_password">
                            Password
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                <IconLock size={16} color="#94A3B8" />
                            </span>
                            <input
                                id="register_password"
                                value={data.password}
                                onChange={e => setData((prev) => ({
                                    ...prev,
                                    password: e.target.value,
                                }))}
                                type="password"
                                placeholder="Masukan password"
                                className="w-full rounded-lg border border-zinc-300 pl-9 pr-3 py-2 text-xs text-zinc-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-medium text-zinc-700" htmlFor="register_konfirmasi_password">
                            Konfirmasi Password
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2">
                                <IconLock size={16} color="#94A3B8" />
                            </span>
                            <input
                                id="register_konfirmasi_password"
                                type="password"
                                placeholder="Ulangi password.."
                                className="w-full rounded-lg border border-zinc-300 pl-9 pr-3 py-2 text-xs text-zinc-900 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        onClick={() => registerHandler()}
                        className="w-full rounded-lg bg-blue-400 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
                    >
                        Daftar
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Register