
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
        <div className="bg-[#131528] shadow-xl rounded-2xl px-3 sm:px-5 py-3 border border-gray-800 w-full min-w-0">

            {/* Heading */}
            <div className="flex justify-between items-center gap-2 mb-3">

                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <div className="text-[#6643e4] text-xl sm:text-2xl shrink-0">
                        <TfiMenuAlt />
                    </div>

                    <h1 className="text-base sm:text-lg font-semibold whitespace-nowrap">
                        Recent Transactions
                    </h1>
                </div>

                <button className="text-[#6643e4] font-semibold flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap shrink-0">
                    View All <FaArrowRight />
                </button>

            </div>

            {/* Transactions */}
            <div className="flex flex-col">

                {data.map((item, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-[35px_minmax(0,1fr)_auto_24px] sm:grid-cols-[40px_minmax(0,1.5fr)_minmax(90px,0.8fr)_minmax(90px,0.8fr)_24px] items-center gap-2 sm:gap-3 border-b border-gray-600 py-3"
                    >

                        {/* Logo */}
                        <div className="text-xl sm:text-2xl">
                            {item.logo}
                        </div>

                        {/* Name and date */}
                        <div className="min-w-0">
                            <p className="truncate text-sm sm:text-base">
                                {item.name}
                            </p>
                            <p className="text-gray-500 text-xs">
                                {item.date}
                            </p>
                        </div>

                        {/* Type */}
                        <div>
                            <span className={`text-xs sm:text-sm ${
                                item.type === "Expense"
                                    ? "bg-[#421836] text-[#EEB0D1] border-red-500"
                                    : "bg-[#113A3B] text-[#269E7E] border-green-500"
                            } border rounded-3xl px-2 sm:px-3 py-1 whitespace-nowrap`}>
                                {item.type}
                            </span>
                        </div>

                        {/* Amount */}
                        <div className="text-xs sm:text-base font-medium whitespace-nowrap">
                            ₹{item.money.toLocaleString("en-IN")}
                        </div>

                        {/* Menu */}
                        <div className="text-gray-400 text-sm sm:text-base">
                            {item.icon}
                        </div>

                    </div>
                ))}

            </div>
        </div>
    )
}

export default LeftSide
