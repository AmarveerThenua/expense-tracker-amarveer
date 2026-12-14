
import { FaSearch, FaFilter } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";

export type Transaction = {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "Income" | "Expense";
  icon: React.ReactNode;
};

type TransactionListProps = {
  transactions: Transaction[];
  search: string;
  setSearch: (value: string) => void;
  filter: string;
  setFilter: (value: string) => void;
};

const TransactionList = ({
  transactions,
  search,
  setSearch,
  filter,
  setFilter,
}: TransactionListProps) => {
  return (
    <div className="bg-[#131528] border border-gray-800 rounded-2xl p-5">
      {/* Search and Filters */}
      <div className="flex justify-between items-center gap-4 mb-6">
        <div className="relative w-[55%]">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full bg-[#181A2D] border border-gray-700 rounded-xl py-3 pl-11 pr-4 outline-none focus:border-purple-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <FaFilter className="text-gray-400" />

          {["All", "Income", "Expense"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 rounded-xl text-sm transition ${
                filter === item
                  ? "bg-[#7B4EF9]"
                  : "bg-[#181A2D] border border-gray-700 text-gray-400"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[2fr_1fr_1.2fr_1fr_30px] gap-3 px-4 py-3 text-gray-500 text-sm border-b border-gray-800">
        <span>Transaction</span>
        <span>Category</span>
        <span>Date</span>
        <span>Amount</span>
        <span></span>
      </div>

      {/* Transaction Rows */}
      <div>
        {transactions.length > 0 ? (
          transactions.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[2fr_1fr_1.2fr_1fr_30px] gap-3 items-center px-4 py-4 border-b border-gray-800/70 hover:bg-[#181A2D] transition"
            >
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#25213D] text-purple-400 flex items-center justify-center text-xl">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-xs text-gray-500">
                    {item.category}
                  </p>
                </div>
              </div>

              <span className="text-gray-400 text-sm">
                {item.category}
              </span>

              <span className="text-gray-400 text-sm">
                {item.date}
              </span>

              <span
                className={`font-semibold ${
                  item.type === "Income"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {item.type === "Income" ? "+" : "-"}₹
                {item.amount.toLocaleString("en-IN")}
              </span>

              <button className="text-gray-400 hover:text-white">
                <BsThreeDotsVertical />
              </button>
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-gray-500">
            No transactions found.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center mt-5 text-sm text-gray-500">
        <p>Showing {transactions.length} transactions</p>
        <p>December 2026</p>
      </div>
    </div>
  );
};

export default TransactionList;
