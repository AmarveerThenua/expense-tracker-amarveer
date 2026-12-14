
import {
  FaUser,
  FaBell,
  FaLock,
  FaPalette,
  FaWallet,
} from "react-icons/fa";

type SettingsSidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const tabs = [
  { name: "Profile", icon: <FaUser /> },
  { name: "Account", icon: <FaWallet /> },
  { name: "Appearance", icon: <FaPalette /> },
  { name: "Notifications", icon: <FaBell /> },
  { name: "Security", icon: <FaLock /> },
];

const SettingsSidebar = ({
  activeTab,
  setActiveTab,
}: SettingsSidebarProps) => {
  return (
    <div className="w-62.5 shrink-0 bg-[#131528] border border-gray-800 rounded-2xl p-3">
      {tabs.map((tab) => (
        <button
          key={tab.name}
          onClick={() => setActiveTab(tab.name)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 transition ${
            activeTab === tab.name
              ? "bg-[#7B4EF9] text-white"
              : "text-gray-400 hover:bg-[#1D2036] hover:text-white"
          }`}
        >
          <span className="text-lg">{tab.icon}</span>
          <span className="font-medium">{tab.name}</span>
        </button>
      ))}
    </div>
  );
};

export default SettingsSidebar;
