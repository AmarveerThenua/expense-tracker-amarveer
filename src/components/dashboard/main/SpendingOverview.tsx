import { SiGoogleanalytics } from "react-icons/si";
import { useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
const SpendingOverview = () => {
    const [currentElement, setCurrentElement] = useState<string>("7D")
    const timePeriods: string[] = ["7D", "30D", "3M", "6M", "1Y"];
    const data = [
        { month: "Jan", income: 17000, expense: 9000 },
        { month: "Feb", income: 27000, expense: 16000 },
        { month: "Mar", income: 20000, expense: 11000 },
        { month: "Apr", income: 26000, expense: 10000 },
        { month: "May", income: 32000, expense: 16000 },
        { month: "Jun", income: 26000, expense: 13000 },
    ];


    return (
        <div className="px-3 py-1 bg-[#131528] border-gray-800 shadow-xl rounded-2xl flex-1 ">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2"><SiGoogleanalytics className="text-[#6C42F6] text-xl" /><h1 className="text-xl">Spending Overview</h1></div>
                <div className="flex items-center gap-3 border border-[#1C1E39] shadow-xl m-2 py-1 rounded-2xl">
                    {timePeriods.map((period) => (
                        <div
                            key={period}
                            onClick={() => {
                                setCurrentElement(period)
                            }}
                            className={`px-4 py-1 rounded-2xl cursor-pointer transition-all duration-200   ${currentElement === period ? "bg-[#7B4EF9]" : "bg-transparent"
                                }`}
                        >
                            {period}
                        </div>
                    ))}
                </div>
            </div>
            <div className="w-full h-62.5">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                        <defs>
                            {/* Income gradient */}
                            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#20C997" stopOpacity={0.35} />
                                <stop offset="100%" stopColor="#20C997" stopOpacity={0.02} />
                            </linearGradient>

                            {/* Expense gradient */}
                            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#E05285" stopOpacity={0.3} />
                                <stop offset="100%" stopColor="#E05285" stopOpacity={0.02} />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="#292D43"
                            strokeDasharray="3 3"
                            vertical={true}
                        />

                        <XAxis
                            dataKey="month"
                            stroke="#A5A8C3"
                            tickLine={false}
                            axisLine={false}
                        />

                        <YAxis
                            stroke="#A5A8C3"
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value / 1000}k`}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#181A2D",
                                border: "1px solid #343750",
                                borderRadius: "10px",
                                color: "#fff",
                            }}
                        />

                        {/* Income wave */}
                        <Area
                            type="monotone"
                            dataKey="income"
                            stroke="#20C997"
                            strokeWidth={3}
                            fill="url(#incomeGradient)"
                            dot={{
                                r: 4,
                                fill: "#20C997",
                                stroke: "#20C997",
                                strokeWidth: 2,
                            }}
                            activeDot={{ r: 6 }}
                        />

                        {/* Expense wave */}
                        <Area
                            type="monotone"
                            dataKey="expense"
                            stroke="#E05285"
                            strokeWidth={3}
                            fill="url(#expenseGradient)"
                            dot={{
                                r: 4,
                                fill: "#E05285",
                                stroke: "#E05285",
                                strokeWidth: 2,
                            }}
                            activeDot={{ r: 6 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default SpendingOverview
