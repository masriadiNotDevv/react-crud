

function Header({title, desc}) {
    return (
    <div className="bg-white fixed w-full h-[10vh] shadow-lg flex items-center px-8">
       <div className="flex justify-center items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M15 6l-6 6l6 6" />
            </svg>
            <div className="">
            <h1 className="font-semibold pl-2">{title}</h1>
            {desc? (<h1 className="font-thin pl-2 text-[13px] pt-[-5px]">{desc}</h1>) : ""}
            </div>
       </div>
        </div>
    )

}

export default Header