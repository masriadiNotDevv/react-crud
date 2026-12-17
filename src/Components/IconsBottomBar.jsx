import { useEffect, useState } from "react"
function IconsBottomBar({ name, icon, active, onClick }) {
   
  return (
    <div onClick={()=>onClick()} className={`${active? "bg-blue-500" : ""} w-min flex h-min p-4 rounded-[20px] flex-col justify-center items-center`}>
      {icon}
      <h1 className={`${active ? "text-white" : "text-blue-500"} text-[10px] font-semibold`}>
        {name}
      </h1>
    </div>
  )
}

export default IconsBottomBar