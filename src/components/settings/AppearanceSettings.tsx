
import { FaMoon, FaSun } from "react-icons/fa";

type AppearanceSettingsProps = {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
};

const AppearanceSettings = ({
  darkMode,
  setDarkMode,
}: AppearanceSettingsProps) => {
  return (
    <div>
      <h2 className="text-xl font-semibold">Appearance</h2>
      <p className="text-gray-500 text-sm mt-1">
        Customize how your application looks
      </p>

      <div className="mt-7">
        <h3 className="font-medium">Theme</h3>
        <p className="text-gray-500 text-sm mt-1">
          Choose your preferred application theme
        </p>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <button
            onClick={() => setDarkMode(true)}
            className={`border rounded-xl p-5 flex flex-col items-center gap-3 ${
              darkMode
                ? "border-purple-500 bg-purple-500/10"
                : "border-gray-700 bg-[#181A2D]"
            }`}
          >
            <FaMoon className="text-2xl text-purple-400" />
            <span>Dark Mode</span>
          </button>

          <button
            onClick={() => setDarkMode(false)}
            className={`border rounded-xl p-5 flex flex-col items-center gap-3 ${
              !darkMode
                ? "border-purple-500 bg-purple-500/10"
                : "border-gray-700 bg-[#181A2D]"
            }`}
          >
            <FaSun className="text-2xl text-yellow-400" />
            <span>Light Mode</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppearanceSettings;
