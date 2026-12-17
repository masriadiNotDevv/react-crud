import {Logo, Hamburger} from './Icons'
function Navbar() {
    return (
        <div className="flex relative items-center px-8  w-full h-[12dvh] border-b-2 border-zinc-200 bg-white shadow-xl">
            <div className="bg-blue-500 rounded-full flex justify-center items-center text-white h-10 w-10">
            <Logo />
            </div>
            <div className="pl-2">
            <h1 className="font-semibold "> Masriadi</h1>
            <h1 className="font-thin mt-[-5px] text-zinc-500 text-sm"> Hello world</h1>
                </div>

                <div className=" h-10  flex justify-center items-center w-10 absolute right-8">
                    <Hamburger />
                    </div>
        </div>
    )
}

export default Navbar 