import { Beranda, IconBantuan, IconProfile, IconTerbooking } from "./Icons"
import { useState } from "react"
import IconsBottomBar from './IconsBottomBar'
function Bottombar() {
    const [on, setOff] = useState({
        beranda : true,
        booking : false,
        bantuan : false,
        profile : false,
    })


    function homeTr() {
        setOff((prev) => ({
            ...prev,
            beranda: true,
            booking: false,
            bantuan : false,
            profile: false,
        }));
    }
    function bookTr() {
        setOff((prev) => ({
            ...prev,
            beranda: false,
            booking: true,
            bantuan : false,
            profile: false,
        }));
    }
    function helpTr() {
        setOff((prev) => ({
            ...prev,
            beranda: false,
            booking: false,
            bantuan : true,
            profile: false,
        }));
    }
    function profileTr() {
        setOff((prev) => ({
            ...prev,
            beranda: false,
            booking: false,
            bantuan : false,
            profile: true,  
        }));
    }
    return (
        <div className="  flex  items-center  justify-center h-[10vh]  w-full   fixed bottom-6">
            <div className="bg-blue-100 outline-2 outline-blue-50 shadow-xl rounded-[24px]  p-1 w-[90%] flex justify-around items-center">
                <IconsBottomBar onClick={() => homeTr()} icon={<Beranda size={20} color={on.beranda ? "white" : "#3B82F6"} />} name="beranda" active={on.beranda} />
                <IconsBottomBar onClick={() => bookTr()} icon={<IconTerbooking size={20} color={on.booking ? "white" : "#3B82F6"} />} name="terbooking" active={on.booking}/>
                <IconsBottomBar onClick={() => helpTr()} icon={<IconBantuan size={20} color={on.bantuan ? "white" : "#3B82F6"} />} name="bantuan" active={on.bantuan} />
                <IconsBottomBar onClick={() => profileTr()} icon={<IconProfile size={20} color={on.profile ? "white" : "#3B82F6"} />} name="profile" active={on.profile}/>
            </div>
        </div>
    )
}

export default Bottombar    