
import { CiSearch } from "react-icons/ci";
import { MdSunny } from "react-icons/md";

const Navbar = () => {
    return (
        <div className="w-full">
            <div className="px-1 sm:px-4 flex justify-between items-center gap-3">

                <div className="relative flex-1 max-w-md">
                    <input
                        className="px-12 py-2 rounded-2xl outline-none border border-gray-600 shadow-[0_3px_10px_rgb(0,0,0,0.2)] w-full bg-[#131528] text-sm sm:text-base"
                        type="text"
                        placeholder="Search transactions..."
                    />

                    <CiSearch className="text-3xl absolute top-1/2 -translate-y-1/2 left-3 opacity-60" />
                </div>

                <div className="flex gap-3 sm:gap-4 items-center shrink-0">
                    <MdSunny className="font-bold text-2xl sm:text-4xl" />

                    <div className="text-2xl sm:text-3xl bg-blue-500 h-9 w-9 sm:h-10 sm:w-10 rounded-full flex items-center justify-center shadow-[0_15px_50px_rgba(8,112,184,0.3)]">
                        A
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Navbar
