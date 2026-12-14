
import { IoHome } from "react-icons/io5";
import { RiMenuFold2Line } from "react-icons/ri";
import { SiGoogleanalytics } from "react-icons/si";
import { IoMdSettings } from "react-icons/io";
import type { ReactNode } from "react";
import { FaFolderOpen } from "react-icons/fa";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";

type NavLinks = {
    id: number;
    icon: ReactNode;
    name: string;
    to: string;
};

const Sidebar = () => {

    const [isOpen, setIsOpen] = useState<boolean>(true);

    const navlinks: NavLinks[] = [
        {
            id: 1,
            icon: <IoHome />,
            name: "Dashboard",
            to: "/"
        },
        {
            id: 2,
            icon: <RiMenuFold2Line />,
            name: "Transactions",
            to: "/transactions"
        },
        {
            id: 3,
            icon: <SiGoogleanalytics />,
            name: "Analytics",
            to: "/analytics"
        },
        {
            id: 4,
            icon: <IoMdSettings />,
            name: "Setting",
            to: "/setting"
        }
    ];

    return (
        <motion.aside
            animate={{
                width: isOpen ? "240px" : "80px"
            }}
            transition={{
                duration: 0.3,
                ease: "easeInOut"
            }}
            className="min-h-screen shrink-0 text-white bg-[#121426] flex flex-col justify-between items-center py-6 border-r border-gray-700 overflow-hidden"
        >

            {/* Top Section */}
            <div className="w-full flex flex-col items-center px-3">

                {/* Logo and Toggle */}
                <div className={`w-full flex items-center mb-10 ${
                    isOpen ? "justify-between px-2" : "justify-center"
                }`}>

                    <div className="flex items-center gap-2 overflow-hidden">

                        <FaFolderOpen className="text-[#613AF3] text-4xl shrink-0" />

                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="whitespace-nowrap overflow-hidden"
                                >
                                    <h1 className="font-bold text-xl">Expense</h1>
                                    <h3 className="font-semibold text-[#613AF3]">
                                        Tracker
                                    </h3>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>

                    {isOpen && (
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-2xl hover:text-[#7C4CF8] transition-colors shrink-0"
                            aria-label="Collapse sidebar"
                        >
                            <RiMenuFold2Line />
                        </button>
                    )}

                </div>

                {/* Collapsed Toggle */}
                {!isOpen && (
                    <button
                        onClick={() => setIsOpen(true)}
                        className="text-2xl mb-8 hover:text-[#7C4CF8] transition-colors"
                        aria-label="Expand sidebar"
                    >
                        <RiMenuFold2Line className="rotate-180" />
                    </button>
                )}

                {/* Navigation Links */}
                <div className="flex flex-col gap-3 w-full">

                    {navlinks.map((link) => (

                        <NavLink
                            key={link.id}
                            to={link.to}
                            end={link.to === "/"}
                            title={!isOpen ? link.name : undefined}
                            className={({ isActive }) => `
                                flex items-center gap-3 h-12 rounded-xl
                                transition-all duration-200
                                ${isOpen ? "px-4" : "justify-center"}
                                ${isActive
                                    ? "bg-linear-to-r from-[#7C4CF8] to-[#6A43F5]"
                                    : "hover:bg-[#252840]"
                                }
                            `}
                        >

                            <span className="text-2xl shrink-0">
                                {link.icon}
                            </span>

                            <AnimatePresence>
                                {isOpen && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        transition={{ duration: 0.2 }}
                                        className="text-base font-medium whitespace-nowrap"
                                    >
                                        {link.name}
                                    </motion.span>
                                )}
                            </AnimatePresence>

                        </NavLink>

                    ))}

                </div>

            </div>

            {/* Bottom Section */}
            <div className={`w-full px-3 ${
                isOpen ? "" : "flex justify-center"
            }`}>

                <motion.div
                    animate={{
                        width: isOpen ? "100%" : "52px"
                    }}
                    transition={{ duration: 0.3 }}
                    className="py-5 shadow-2xl shadow-blue-500/20 rounded-2xl flex flex-col items-center justify-center gap-3 overflow-hidden"
                >

                    <FaFolderOpen className="text-[#6A43F5] text-5xl shrink-0" />

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="whitespace-nowrap text-center"
                            >
                                <h1 className="font-medium text-lg">
                                    Track Smarter,
                                </h1>

                                <h2 className="font-medium text-[17px]">
                                    Save Better
                                </h2>

                                <button className="px-6 py-2 mt-3 bg-[#7C4CF8] rounded-xl font-medium">
                                    Set Budget
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </motion.div>

            </div>

        </motion.aside>
    );
};

export default Sidebar;
