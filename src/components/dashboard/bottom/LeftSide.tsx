import { FaArrowRight } from "react-icons/fa6";
import { TfiMenuAlt } from "react-icons/tfi";
import { IoBagAdd, IoFastFood } from "react-icons/io5";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCartArrowDown, FaLaptop } from "react-icons/fa";
import { GiCommercialAirplane } from "react-icons/gi";

import type { ReactNode } from "react";
type Data = {
    logo: ReactNode,
    name: string,
    type: string,
    date: string,
    money: number,
    icon: ReactNode,
}
const LeftSide = () => {
    const data: Data[] = [
        {
            logo: <IoBagAdd />,
            name: "Salary",
            type: "Income",
            date: "10-Dec-2026",
            money: 30000,
            icon: <BsThreeDotsVertical />
        },
        {
            logo: <IoFastFood />,
            name: "Food",
            type: "Expense",
            date: "09-Dec-2026",
            money: 2000,
            icon: <BsThreeDotsVertical />
        },
        {
            logo: <FaCartArrowDown />,
            name: "Shopping",
            type: "Expense",
            date: "08-Dec-2026",
            money: 3000,
            icon: <BsThreeDotsVertical />
        },
        {
            logo: <FaLaptop />,
            name: "Freelancing",
            type: "Income",
            date: "05-Dec-2026",
            money: 5000,
            icon: <BsThreeDotsVertical />
        },
        {
            logo: <GiCommercialAirplane />,
            name: "Travel",
            type: "Expense",
            date: "03-Dec-2026",
            money: 1500,
            icon: <BsThreeDotsVertical />
        }
    ];
    return (
        <div className="bg-[#131528] shadow-xl rounded-2xl  px-5 py-2 border border-gray-800 w-[73%]">
            <div className="flex justify-between">
                <div className="flex items-center gap-3">
                    <div className="text-[#6643e4] text-2xl"><TfiMenuAlt /></div>
                    <div className="text-lg font-semibold">
                        <h1>Recent Transactions</h1>
                    </div>
                </div>
                <div>
                    <p className="text-[#6643e4] font-semibold flex items-center gap-2">View All<FaArrowRight /></p>
                </div>
            </div>
            <div className="flex flex-col">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-[50px_1.5fr_1fr_1fr_30px] items-center gap-3 border-b border-gray-600 p-3"
                    >
                        <div className="text-2xl">
                            {item.logo}
                        </div>

                     
                        <div>{item.name}</div>

                        {/* Type */}
                        <div>
                            <span className={`${item.type === "Expense"
                                    ? "bg-[#421836] text-[#EEB0D1] border-red-500"
                                    : "bg-[#113A3B] text-[#269E7E] border-green-500"
                                } border-2 rounded-3xl px-3 py-1`}>
                                {item.type}
                            </span>
                        </div>

                        {/* Amount */}
                        <div>₹{item.money.toLocaleString("en-IN")}</div>

                        {/* Menu icon */}
                        <div>{item.icon}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default LeftSide
