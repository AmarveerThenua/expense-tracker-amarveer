
import MainRIghtSide from "./main/MainRightSide"
import { FaRupeeSign, FaFolder } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";
import SpendingOverview from "./main/SpendingOverview";

const Main = () => {
    return (
        <div className="flex flex-col lg:flex-row items-stretch mt-4 gap-4 w-full min-w-0">

            {/* Left Main Content */}
            <div className="w-full lg:flex-1 min-w-0 px-1 sm:px-4 py-2 flex flex-col">

                <div>
                    <h1 className="font-bold text-xl sm:text-2xl">
                        Hello, <span className="text-[#6B39F7]">Amarveer!</span>
                    </h1>

                    <p className="text-gray-400 font-medium text-sm sm:text-base">
                        Here's your financial overview for this month
                    </p>
                </div>

                {/* Financial Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 my-3">

                    {/* Income */}
                    <div className="bg-linear-to-r from-green-300/40 to-green-400/20 min-h-30 rounded-3xl px-4 sm:px-5 py-3 flex items-center gap-3 sm:gap-5">
                        <div className="shrink-0">
                            <div className="h-12 w-12 bg-green-500 text-2xl flex items-center justify-center text-white rounded-full rotate-45">
                                <FaArrowUp />
                            </div>
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm sm:text-base">Total Income</h3>
                            <h1 className="flex items-center font-bold text-xl">
                                <FaRupeeSign className="text-sm" /> 35,000
                            </h1>
                            <p className="text-xs sm:text-sm text-green-400 flex items-center gap-1">
                                <FaArrowUp /> +12% From last month
                            </p>
                        </div>
                    </div>

                    {/* Expense */}
                    <div className="bg-linear-to-r from-red-300/40 to-red-400/20 min-h-30 rounded-3xl px-4 sm:px-5 py-3 flex items-center gap-3 sm:gap-5">
                        <div className="shrink-0">
                            <div className="h-12 w-12 bg-[#C25479] text-2xl flex items-center justify-center text-white rounded-full rotate-180">
                                <FaArrowUp />
                            </div>
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm sm:text-base">Total Expense</h3>
                            <h1 className="flex items-center font-bold text-xl">
                                <FaRupeeSign className="text-sm" /> 12,500
                            </h1>
                            <p className="text-xs sm:text-sm text-red-400 flex items-center gap-1">
                                <FaArrowUp /> +8% From last month
                            </p>
                        </div>
                    </div>

                    {/* Balance */}
                    <div className="bg-linear-to-r from-purple-300/40 to-purple-400/20 min-h-30 rounded-3xl px-4 sm:px-5 py-3 flex items-center gap-3 sm:gap-5 sm:col-span-2 xl:col-span-1">
                        <div className="shrink-0">
                            <div className="h-12 w-12 bg-purple-500 text-2xl flex items-center justify-center text-white rounded-full shadow-[0_10px_20px_rgba(190,67,233,0.7)]">
                                <FaFolder />
                            </div>
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm sm:text-base">Total Balance</h3>
                            <h1 className="flex items-center font-bold text-xl">
                                <FaRupeeSign className="text-sm" /> 22,500
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-400 flex items-center gap-1">
                                <FaArrowUp /> +8% From last month
                            </p>
                        </div>
                    </div>

                </div>

                {/* Chart */}
                <SpendingOverview />

            </div>

            {/* Right Transaction Form */}
            <div className="w-full lg:w-[320px] xl:w-87.5 shrink-0 lg:mt-18">
                <MainRIghtSide />
            </div>

        </div>
    )
}

export default Main
