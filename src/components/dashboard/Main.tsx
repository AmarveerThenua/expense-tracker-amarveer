import MainRIghtSide from "./main/MainRightSide"
import { FaRupeeSign, FaFolder } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";
import SpendingOverview from "./main/SpendingOverview";

const Main = () => {

    return (
        <div className="flex items-stretch mt-4 gap-3">
            <div className="w-[75%] px-4 py-2 flex flex-col">
                <div>
                    <div>
                        <h1 className="font-bold text-2xl">Hello, <span className="text-[#6B39F7]">Amarveer!</span></h1>
                        <p className="text-gray-400 font-medium">Here's your financial overview  for this month</p>
                    </div>
                </div>
                <div className="flex items-center justify-between my-2">
                    <div className="bg-linear-to-r from-green-300/40 to-green-400/20 w-[32%] h-30 rounded-3xl px-5 py-3 flex items-center gap-5">
                        <div>
                            <div className="h-12 w-12 bg-green-500 text-3xl flex items-center justify-center text-white rounded-full rotate-45">
                                <FaArrowUp />
                            </div>
                        </div>
                        <div>
                            <h3>Total Income</h3>
                            <h1 className="flex items-center font-bold text-xl"><FaRupeeSign className="text-sm font-light" /> 35,000</h1>
                            <p className="whitespace-nowrap text-green-400 flex items-center"><FaArrowUp /> +12% From the last month</p>
                        </div>
                    </div>
                    <div className="bg-linear-to-r from-red-300/40 to-red-400/20 w-[32%] h-30 rounded-3xl px-5 py-3 flex items-center gap-5">
                        <div>
                            <div className="h-12 w-12 bg-[#C25479] text-3xl flex items-center justify-center text-white rounded-full rotate-180">
                                <FaArrowUp />
                            </div>
                        </div>
                        <div>
                            <h3>Total Expense</h3>
                            <h1 className="flex items-center font-bold text-xl"><FaRupeeSign className="text-sm font-light" /> 12,500</h1>
                            <p className="whitespace-nowrap text-red-400 flex items-center"><FaArrowUp /> +8% From the last month</p>
                        </div>
                    </div>
                    <div className="bg-linear-to-r from-purple-300/40 to-purple-400/20 w-[32%] h-30 rounded-3xl px-5 py-3 flex items-center gap-5">
                        <div>
                            <div className="h-12 w-12 bg-purple-500 text-3xl flex items-center justify-center text-white rounded-full shadow-[0_10px_20px_rgba(190,67,233,0.7)] ">
                                <FaFolder />
                            </div>
                        </div>
                        <div>
                            <h3>Total Income</h3>
                            <h1 className="flex items-center font-bold text-xl"><FaRupeeSign className="text-sm font-light" /> 35,000</h1>
                            <p className="whitespace-nowrap text-purple-400 flex items-center"><FaArrowUp /> +8% From the last month</p>
                        </div>
                    </div>
                </div>
                <SpendingOverview />
            </div>
            <MainRIghtSide />
        </div>
    )
}

export default Main
