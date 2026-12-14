
import { useState } from "react";

import AnalyticsSummary from "../components/analytics/AnalyticsSummary";
import AnalyticsCharts from "../components/analytics/AnalyticsCharts";

const Analytics = () => {
  const [period, setPeriod] = useState("6M");

  const periods = ["7D", "30D", "3M", "6M", "1Y"];

  return (
    <div className="min-h-screen w-full bg-[#0E101E] text-white p-5">
  
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-gray-400 text-sm mt-1">
            Understand your financial performance
          </p>
        </div>

        <div className="flex items-center gap-2 bg-[#131528] border border-gray-800 rounded-xl p-1">
          {periods.map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                period === item
                  ? "bg-[#7B4EF9] text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <AnalyticsSummary />
      
      <AnalyticsCharts />
    </div>
  );
};

export default Analytics;
