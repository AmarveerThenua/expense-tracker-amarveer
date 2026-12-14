import { GiRosaShield } from "react-icons/gi";
const RIghtSide = () => {
    return (

        <div className="bg-[#131528] w-[27%] h-full py-5 rounded-2xl border border-gray-800 shadow-2xl px-4">
            <div className="flex items-center gap-3 py-4">
                <div className="text-2xl font-bold">
                    <GiRosaShield />
                </div>
                <h1 className="font-bold text-xl">Category Breakdown</h1>
            </div>
            <div className="py-4 flex justify-between ">
                <div className="h-40 w-40 rounded-full p-5 bg-[conic-gradient(#3B82F6_0%_40%,#FCA5A5_40%_70%,#FDE68A_70%_90%,#A855F7_90%_100%)]">
                    <div className="h-full w-full rounded-full bg-[#131528] flex flex-col justify-center items-center">
                        <h2>12.k</h2>
                        <p className="whitespace-nowrap">Total spent</p>
                    </div>
                </div>
                <div className="flex flex-col justify-between ">
                    <div className="flex justify-between items-center w-32">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-[#3B82F6]" />
                            <div>Food</div>
                        </div>
                        <div>
                            40%
                        </div>
                    </div>
                    <div className="flex justify-between items-center w-33">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-[#FCA5A5]" />
                            <div>Shopping</div>
                        </div>
                        <div>
                            30%
                        </div>
                    </div>
                      <div className="flex justify-between items-center w-32">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-[#FDE68A]" />
                            <div>Travel</div>
                        </div>
                        <div>
                            20%
                        </div>
                    </div>
                      <div className="flex justify-between items-center w-32">
                        <div className="flex items-center gap-1">
                            <div className="h-3 w-3 rounded-full bg-[#A855F7]" />
                            <div>Others</div>
                        </div>
                        <div>
                            10%
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RIghtSide
