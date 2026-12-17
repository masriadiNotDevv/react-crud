
import Bottombar from "../Components/Bottombar"
import Navbar from "../Components/Navbar"
import Header from "./Header"
function Profile() {
    return (
      <div className="h-screen w-full bg-zinc-100">
        <Header title="Profile"/>
        <div className="h-full pt-30 p-8 w-full ">
            <div className=" h-26 bg-blue-500 shadow-lg shadow-blue-300 rounded-r-2xl  rounded-l-2xl p-4 items-center flex">
                <div className="h-full w-26 rounded-r-2xl rounded-l-xl  border-1 border-zinc-200 bg-white"></div>
            <div className=" h-full w-62 pl-4">
                <h1 className="text-2xl text-white font-semibold">Masriadi </h1>
                <h1 className="text-sm text-blue-200 font-thin">serangbee@gmail.com </h1>
                <h1 className="text-sm text-blue-200 font-thin">083137555097</h1>
            </div>
                </div>
        </div>
        <Bottombar />
      </div>
    )
}

export default Profile