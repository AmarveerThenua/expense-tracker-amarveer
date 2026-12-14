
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
    const [currentElement, setCurrentElement] = useState<string>("7D");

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
        <div className="w-full min-w-0 px-3 sm:px-4 py-3 bg-[#131528] border border-gray-800 shadow-xl rounded-2xl">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                <div className="flex items-center gap-2">
                    <SiGoogleanalytics className="text-[#6C42F6] text-xl shrink-0" />
                    <h1 className="text-lg sm:text-xl">Spending Overview</h1>
                </div>

                <div className="flex flex-wrap items-center gap-1 sm:gap-2 border border-[#1C1E39] shadow-xl p-1 rounded-2xl w-fit max-w-full">
                    {timePeriods.map((period) => (
                        <button
                            key={period}
                            onClick={() => setCurrentElement(period)}
                            className={`px-3 sm:px-4 py-1 rounded-2xl cursor-pointer transition-all duration-200 text-xs sm:text-sm ${
                                currentElement === period
                                    ? "bg-[#7B4EF9]"
                                    : "bg-transparent"
                            }`}
                        >
                            {period}
                        </button>
                    ))}
                </div>

            </div>

            <div className="w-full min-w-0 h-56 sm:h-64 lg:h-72 mt-3">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#20C997" stopOpacity={0.35} />
                                <stop offset="100%" stopColor="#20C997" stopOpacity={0.02} />
                            </linearGradient>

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
                            tick={{ fontSize: 12 }}
                        />

                        <YAxis
                            stroke="#A5A8C3"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fontSize: 11 }}
                            tickFormatter={(value) => `${value / 1000}k`}
                            width={40}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#181A2D",
                                border: "1px solid #343750",
                                borderRadius: "10px",
                                color: "#fff",
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="income"
                            stroke="#20C997"
                            strokeWidth={3}
                            fill="url(#incomeGradient)"
                            dot={{ r: 3, fill: "#20C997", stroke: "#20C997" }}
                            activeDot={{ r: 6 }}
                        />

                        <Area
                            type="monotone"
                            dataKey="expense"
                            stroke="#E05285"
                            strokeWidth={3}
                            fill="url(#expenseGradient)"
                            dot={{ r: 3, fill: "#E05285", stroke: "#E05285" }}
                            activeDot={{ r: 6 }}
                        />

                    </AreaChart>
                </ResponsiveContainer>
            </div>

        </div>
    )
}

export default SpendingOverview
