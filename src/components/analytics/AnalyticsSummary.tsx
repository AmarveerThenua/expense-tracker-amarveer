
import {
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaWallet,
} from "react-icons/fa6";
import { FaRupeeSign } from "react-icons/fa";

const AnalyticsSummary = () => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-5">
      {/* Total Income */}
      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-gray-400">Total Income</p>
          <div className="h-10 w-10 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center">
            <FaArrowTrendUp />
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-3 flex items-center">
          <FaRupeeSign className="text-base" />35,000
        </h2>
        <p className="text-green-400 text-sm mt-2">
          +12% from last month
        </p>
      </div>

      {/* Total Expenses */}
      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-gray-400">Total Expenses</p>
          <div className="h-10 w-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center">
            <FaArrowTrendDown />
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-3 flex items-center">
          <FaRupeeSign className="text-base" />12,500
        </h2>
        <p className="text-red-400 text-sm mt-2">
          +8% from last month
        </p>
      </div>

      {/* Net Savings */}
      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <p className="text-gray-400">Net Savings</p>
          <div className="h-10 w-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
            <FaWallet />
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-3 flex items-center">
          <FaRupeeSign className="text-base" />22,500
        </h2>
        <p className="text-purple-400 text-sm mt-2">
          64.2% savings rate
        </p>
      </div>
    </div>
  );
};

export default AnalyticsSummary;
