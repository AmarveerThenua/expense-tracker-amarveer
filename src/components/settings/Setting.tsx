
import { useState } from "react";
import { FaSave } from "react-icons/fa";

import SettingsSidebar from "./SettingsSidebar";
import ProfileSettings from "./ProfileSettings";
import AccountSettings from "./AccountSettings";
import AppearanceSettings from "./AppearanceSettings";
import NotificationSettings from "./NotificationSettings";
import SecuritySettings from "./SecuritySettings";

const Setting = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  const [darkMode, setDarkMode] = useState(true);

  const [notifications, setNotifications] = useState({
    transactions: true,
    budget: true,
    updates: false,
  });

  return (
    <div className="min-h-screen w-full bg-[#0E101E] text-white p-5">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage your account and application preferences
        </p>
      </div>

      <div className="flex gap-5 items-start">
        <SettingsSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <div className="flex-1 min-w-0 bg-[#131528] border border-gray-800 rounded-2xl p-6">
          {activeTab === "Profile" && <ProfileSettings />}

          {activeTab === "Account" && <AccountSettings />}

          {activeTab === "Appearance" && (
            <AppearanceSettings
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
          )}

          {activeTab === "Notifications" && (
            <NotificationSettings
              notifications={notifications}
              setNotifications={setNotifications}
            />
          )}

          {activeTab === "Security" && <SecuritySettings />}

          {/* Save Button */}
          <div className="flex justify-end mt-8 pt-5 border-t border-gray-800">
            <button className="flex items-center gap-2 bg-[#7B4EF9] hover:bg-[#6939e8] px-5 py-3 rounded-xl font-semibold transition">
              <FaSave />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;
