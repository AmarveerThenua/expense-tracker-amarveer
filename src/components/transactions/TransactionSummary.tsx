
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import { IoWallet } from "react-icons/io5";

type TransactionSummaryProps = {
  totalIncome: number;
  totalExpenses: number;
};

const TransactionSummary = ({
  totalIncome,
  totalExpenses,
}: TransactionSummaryProps) => {
  const netBalance = totalIncome - totalExpenses;

  const formatAmount = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center gap-3 text-green-400">
          <FaArrowDown className="text-xl" />
          <p>Total Income</p>
        </div>
        <h2 className="text-2xl font-bold mt-3">
          {formatAmount(totalIncome)}
        </h2>
        <p className="text-gray-500 text-sm mt-1">This month</p>
      </div>

      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center gap-3 text-red-400">
          <FaArrowUp className="text-xl" />
          <p>Total Expenses</p>
        </div>
        <h2 className="text-2xl font-bold mt-3">
          {formatAmount(totalExpenses)}
        </h2>
        <p className="text-gray-500 text-sm mt-1">This month</p>
      </div>

      <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
        <div className="flex items-center gap-3 text-purple-400">
          <IoWallet className="text-xl" />
          <p>Net Balance</p>
        </div>
        <h2 className="text-2xl font-bold mt-3">
          {formatAmount(netBalance)}
        </h2>
        <p className="text-gray-500 text-sm mt-1">This month</p>
      </div>
    </div>
  );
};

export default TransactionSummary;
