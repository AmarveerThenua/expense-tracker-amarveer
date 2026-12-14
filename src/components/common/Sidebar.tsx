import { IoHome } from "react-icons/io5";
import { RiMenuFold2Line } from "react-icons/ri";
import { SiGoogleanalytics } from "react-icons/si";
import { IoMdSettings } from "react-icons/io";
import type { ReactNode } from "react";
import { FaFolderOpen } from "react-icons/fa";
import { useState } from "react";
import { NavLink } from "react-router-dom";
type NavLinks = {
  id: number,
  icon: ReactNode;
  name: string;
  to: string
}
const Sidebar = () => {
  const [active, setActive] = useState<string>("dashboard")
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
      to: "transactions"
    }
    ,
    {
      id: 3,
      icon: <SiGoogleanalytics />,
      name: "Analytics",
      to: "analytics"
    },
    {
      id: 4,
      icon: <IoMdSettings />,
      name: "Setting",
      to: "setting"
    }
  ]
  return (
    <div className="min-h-screen w-60 text-white bg-[#121426]  flex flex-col justify-between items-center py-10 border-r border-gray-700">
      <div className="flex flex-col ">
        <div className="text-2xl flex items-center justify-center gap-3 mb-10">
          <div><FaFolderOpen className="text-[#613AF3] text-6xl font-bold" /></div>
          <div>
            <h1 className="font-bold">Expense</h1>
            <h3 className="font-semibold text-[#613AF3]">Tracker</h3>
          </div>
        </div>
        {navlinks.map((link: NavLinks) => (
          <NavLink key={link.id} to={link.to}>
            <div className=" flex flex-col justify-evenly gap-4  h-12.5">

              <div onClick={() => {
                setActive(link.name.toLowerCase())
              }} className={`text-xl px-4 flex  gap-2 items-center  rounded-lg h-[80%] w-full mx-auto  cursor-pointer ${active === link.name.toLowerCase() ? "bg-linear-to-r from-[#7C4CF8] to-[#6A43F5]"
                : "bg-transparent  hover:bg-[#252840]"
                } `}>
                <div>{link.icon}</div>
                <div>{link.name}</div>
              </div>
            </div>
          </NavLink>
        ))}
      </div>
      <div className="px-7 py-6  shadow-2xl shadow-blue-500/20 rounded-2xl flex flex-col items-center justify-between ">
        <div><FaFolderOpen className="text-[#6A43F5] text-8xl" /></div>
        <div>
          <h1 className="font-medium text-lg">Track Smarter,</h1>
          <h2 className="font-medium text-center text-[17px]">Save Better</h2>
        </div>
        <div>
          <button
            className="px-8 py-2 mt-2 bg-[#7C4CF8] rounded-xl font-medium"
          >Set Budget</button>
        </div>
      </div>
    </div >
  )
}

export default Sidebar
