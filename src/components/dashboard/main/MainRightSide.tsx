
import { GiMoneyStack, GiExpense } from "react-icons/gi";
import { FaBoxesStacked } from "react-icons/fa6";
import {
    MdOutlineSubtitles,
    MdOutlineMessage,
    MdCurrencyRupee,
    MdOutlineDateRange
} from "react-icons/md";
import { useState } from "react";

type FormHandler = {
    title: string;
    select: string;
    date: string;
    amount: string;
    description: string;
};

type TransactionType = "Income" | "Expense";

const getLocalDate = () => {
    const date = new Date();
    const offset = date.getTimezoneOffset();

    return new Date(date.getTime() - offset * 60000)
        .toISOString()
        .split("T")[0];
};

const MainRIghtSide = () => {
    const [transactionType, setTransactionType] =
        useState<TransactionType>("Income");

    const [formData, setFormData] = useState<FormHandler>({
        title: "",
        select: "",
        date: getLocalDate(),
        amount: "",
        description: ""
    });

    const formHandler = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const transaction = {
            ...formData,
            type: transactionType,
            amount: Number(formData.amount)
        };

        console.log(transaction);

        setFormData({
            title: "",
            select: "",
            date: getLocalDate(),
            amount: "",
            description: ""
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="relative top-18 h-full flex flex-col p-4 bg-[#181A2D] border border-gray-800 rounded-2xl">

            {/* Heading */}
            <div className="flex gap-3 items-center">
                <div className="h-7 w-7 rounded-full bg-[#6B39F7] flex justify-center items-center pb-2 text-3xl">
                    +
                </div>
                <h1 className="font-medium">Add Transaction</h1>
            </div>

            {/* Transaction Type */}
            <div className="flex justify-between items-center mt-3 gap-2">

                <button
                    type="button"
                    onClick={() => setTransactionType("Income")}
                    className={`flex items-center gap-3 px-4 py-1 rounded-2xl border-2 cursor-pointer ${transactionType === "Income"
                            ? "bg-green-300/30 border-green-600"
                            : "bg-[#1D2036] border-gray-700"
                        }`}
                >
                    <GiMoneyStack className="text-xl text-green-400" />
                    <span className="font-semibold">Income</span>
                </button>

                <button
                    type="button"
                    onClick={() => setTransactionType("Expense")}
                    className={`flex items-center gap-3 px-4 py-1 rounded-2xl border-2 cursor-pointer ${transactionType === "Expense"
                            ? "bg-red-300/20 border-red-600"
                            : "bg-[#1D2036] border-gray-700"
                        }`}
                >
                    <GiExpense className="text-xl text-red-400" />
                    <span className="font-semibold">Expense</span>
                </button>

            </div>

            {/* Form */}
            <form
                onSubmit={formHandler}
                className="mt-3 flex flex-1 flex-col justify-between gap-3"
            >

                {/* Title */}
                <div className="relative">
                    <input
                        onChange={handleChange}
                        name="title"
                        value={formData.title}
                        required
                        className="border border-gray-500 px-10 py-2 rounded-xl w-full outline-none"
                        type="text"
                        placeholder="Title (e.g. Salary)"
                    />
                    <MdOutlineSubtitles className="absolute text-2xl text-gray-400 left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Category */}
                <div className="relative">
                    <select
                        onChange={handleChange}
                        name="select"
                        value={formData.select}
                        required
                        className="border border-gray-500 bg-[#181A2D] text-gray-400 px-10 py-2 rounded-xl w-full outline-none"
                    >
                        <option value="" disabled>
                            Select Category
                        </option>
                        {transactionType === "Income" ? (
                            <>
                                <option value="Salary">Salary</option>
                                <option value="Freelancing">Freelancing</option>
                                <option value="Business">Business</option>
                                <option value="Other">Other</option>
                            </>
                        ) : (
                            <>
                                <option value="Food">Food</option>
                                <option value="Shopping">Shopping</option>
                                <option value="Travel">Travel</option>
                                <option value="Bills">Bills</option>
                                <option value="Other">Other</option>
                            </>
                        )}
                    </select>

                    <FaBoxesStacked className="absolute text-2xl text-gray-400 left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Date */}
                <div className="relative">
                    <input
                        onChange={handleChange}
                        name="date"
                        value={formData.date}
                        required
                        className="border border-gray-500 px-10 py-2 rounded-xl w-full outline-none text-gray-400 [&::-webkit-calendar-picker-indicator]:invert [&::-webkit-calendar-picker-indicator]:opacity-70"
                        type="date"
                    />
                    <MdOutlineDateRange className="absolute text-2xl text-gray-400 left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Amount */}
                <div className="relative">
                    <input
                        onChange={handleChange}
                        value={formData.amount}
                        name="amount"
                        required
                        min="0"
                        step="0.01"
                        className="border border-gray-500 px-10 py-2 rounded-xl w-full outline-none"
                        type="number"
                        placeholder="Amount"
                    />
                    <MdCurrencyRupee className="absolute text-2xl text-gray-400 left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Description */}
                <div className="relative">
                    <input
                        onChange={handleChange}
                        value={formData.description}
                        name="description"
                        className="border border-gray-500 px-10 py-2 rounded-xl w-full outline-none"
                        type="text"
                        placeholder="Description (optional)"
                    />
                    <MdOutlineMessage className="absolute text-2xl text-gray-400 left-3 top-1/2 -translate-y-1/2" />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full py-2 px-4 rounded-xl bg-[#7B4EF9] font-semibold cursor-pointer hover:bg-[#6939e8] transition-colors"
                >
                    Add Transaction
                </button>

            </form>
        </div>
    );
};

export default MainRIghtSide;
