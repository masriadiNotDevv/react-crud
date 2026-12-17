import { Beranda, IconBantuan, IconProfile, IconTerbooking } from "./Icons";
import { useNavigate, useLocation } from "react-router-dom";
import IconsBottomBar from "./IconsBottomBar";
const menus = [
    { key: "beranda", name: "beranda", path: "/home", Icon: Beranda },
    { key: "booking", name: "terbooking", path: "/terbooking", Icon: IconTerbooking },
    { key: "bantuan", name: "bantuan", path: "/bantuan", Icon: IconBantuan },
    { key: "profile", name: "profile", path: "/profile", Icon: IconProfile },
];
function Bottombar() {
    const navigate = useNavigate();
    const location = useLocation();
    return (
        <div className="flex items-center justify-center h-[10vh] w-full fixed bottom-2">
            <div className="bg-blue-100 outline-2 outline-blue-50 shadow-xl rounded-[24px] p-1 w-[90%] flex justify-around items-center">
                {menus.map(({ key, name, path, Icon }) => {
                    const isActive = location.pathname === path;
                    return (
                        <IconsBottomBar
                            key={key}
                            onClick={() => navigate(path)}
                            icon={<Icon size={20} color={isActive ? "white" : "#3B82F6"} />}
                            name={name}
                            active={isActive}
                        />
                    );
                })}
            </div>
        </div>
    );
}

export default Bottombar;