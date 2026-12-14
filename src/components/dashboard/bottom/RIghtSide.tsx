
import { GiRosaShield } from "react-icons/gi";

const RIghtSide = () => {
    return (
        <div className="bg-[#131528] w-full min-w-0 py-4 sm:py-5 rounded-2xl border border-gray-800 shadow-2xl px-3 sm:px-4">

            {/* Heading */}
            <div className="flex items-center gap-3 py-3 sm:py-4">
                <div className="text-2xl font-bold shrink-0">
                    <GiRosaShield />
                </div>

                <h1 className="font-bold text-lg sm:text-xl">
                    Category Breakdown
                </h1>
            </div>

            {/* Chart and Legend */}
            <div className="py-3 flex flex-col sm:flex-row items-center justify-around gap-5">

                {/* Donut Chart */}
                <div className="h-40 w-40 sm:h-36 sm:w-36 lg:h-40 lg:w-40 shrink-0 rounded-full p-5 bg-[conic-gradient(#3B82F6_0%_40%,#FCA5A5_40%_70%,#FDE68A_70%_90%,#A855F7_90%_100%)]">

                    <div className="h-full w-full rounded-full bg-[#131528] flex flex-col justify-center items-center">
                        <h2 className="font-bold text-xl">12.5k</h2>
                        <p className="text-gray-400 text-sm whitespace-nowrap">
                            Total spent
                        </p>
                    </div>

                </div>

                {/* Legend */}
                <div className="flex flex-col gap-4 w-full sm:w-auto">

                    <div className="flex justify-between items-center gap-5">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-[#3B82F6]" />
                            <span>Food</span>
                        </div>
                        <span>40%</span>
                    </div>

                    <div className="flex justify-between items-center gap-5">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-[#FCA5A5]" />
                            <span>Shopping</span>
                        </div>
                        <span>30%</span>
                    </div>

                    <div className="flex justify-between items-center gap-5">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-[#FDE68A]" />
                            <span>Travel</span>
                        </div>
                        <span>20%</span>
                    </div>

                    <div className="flex justify-between items-center gap-5">
                        <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full bg-[#A855F7]" />
                            <span>Others</span>
                        </div>
                        <span>10%</span>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default RIghtSide
