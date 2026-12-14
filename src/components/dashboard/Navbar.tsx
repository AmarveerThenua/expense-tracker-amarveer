import { CiSearch } from "react-icons/ci";
import { MdSunny } from "react-icons/md";
const Navbar = () => {
    return (
        <div>
            <div className="px-4 flex  justify-between">
                <div>
                    <div className="relative">
                        <input
                            className="  px-14   py-2 rounded-2xl outline-none border border-gray-600 shadow-[0_3px_10px_rgb(0,0,0,0.2)] w-100"
                            type="text"
                            placeholder="Search transactions..."
                        />
                        <div className="text-3xl absolute top-1/2 -translate-y-1/2 left-3 opacity-60 "><CiSearch /></div>
                    </div>
                </div>
                <div className="flex gap-4  items-center ">
                    <MdSunny className="font-bold text-4xl" />
                    <div className="text-3xl bg-blue-500 h-10 w-10 rounded-full text-center shadow-[0_15px_50px_rgba(8,112,184,0.3)]">
                        A
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar


