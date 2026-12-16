import { Icons } from "./Icons";
// jangan edit file ini kecuali pengguna
function IconKategori({ icon, title }) {
    const Icon = Icons[icon];

    return (
        <div className="p-2 w-24 bg-blue-50 rounded-xl flex  items-center justify-center gap-1">
            {Icon ? <Icon size={12} color="#3B82F6" /> : null}
            <span className="text-[11px] text-blue-500 font-medium">{title}</span>
        </div>
    )
}

export default IconKategori

