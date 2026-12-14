
import { useState } from "react";
import { FaDownload } from "react-icons/fa";

import TransactionSummary from "../components/transactions/TransactionSummary";
import TransactionList, {
  type Transaction,
} from "../components/transactions/TransactionList";

import {
  IoFastFood,
  IoBagHandle,
  IoAirplane,
  IoLaptop,
  IoWallet,
} from "react-icons/io5";

const initialTransactions: Transaction[] = [
  {
    id: 1,
    title: "Monthly Salary",
    category: "Salary",
    date: "10 Dec 2026",
    amount: 30000,
    type: "Income",
    icon: <IoWallet />,
  },
  {
    id: 2,
    title: "Grocery Shopping",
    category: "Food",
    date: "11 Dec 2026",
    amount: 2000,
    type: "Expense",
    icon: <IoFastFood />,
  },
  {
    id: 3,
    title: "New Clothes",
    category: "Shopping",
    date: "11 Dec 2026",
    amount: 3000,
    type: "Expense",
    icon: <IoBagHandle />,
  },
  {
    id: 4,
    title: "Freelance Project",
    category: "Freelancing",
    date: "12 Dec 2026",
    amount: 5000,
    type: "Income",
    icon: <IoLaptop />,
  },
  {
    id: 5,
    title: "Holiday Trip",
    category: "Travel",
    date: "12 Dec 2026",
    amount: 1500,
    type: "Expense",
    icon: <IoAirplane />,
  },
];

const Transction = () => {
  const [transactions] = useState<Transaction[]>(initialTransactions);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "Expense")
    .reduce((total, item) => total + item.amount, 0);

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || item.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen w-full bg-[#0E101E] text-white p-5">

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage and track all your transactions
          </p>
        </div>

        <button className="flex items-center gap-2 bg-[#7B4EF9] hover:bg-[#6939e8] px-4 py-2 rounded-xl transition">
          <FaDownload />
          Export
        </button>
      </div>

      
      <TransactionSummary
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
      />

      <TransactionList
        transactions={filteredTransactions}
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  );
};

export default Transction;
