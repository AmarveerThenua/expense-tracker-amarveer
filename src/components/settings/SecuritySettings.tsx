
import { FaShieldAlt } from "react-icons/fa";

const SecuritySettings = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold">Security</h2>
      <p className="text-gray-500 text-sm mt-1">
        Manage your account security
      </p>

      <div className="mt-7 space-y-5">
        <div className="flex items-center gap-4 bg-[#181A2D] border border-gray-800 rounded-xl p-4">
          <FaShieldAlt className="text-2xl text-green-400" />
          <div>
            <h3 className="font-medium">Account Protection</h3>
            <p className="text-gray-500 text-sm">
              Keep your account information secure
            </p>
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-400">Current Password</label>
          <input
            type="password"
            placeholder="Enter current password"
            className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400">New Password</label>
          <input
            type="password"
            placeholder="Enter new password"
            className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />
        </div>

        <button className="bg-[#7B4EF9] hover:bg-[#6939e8] px-5 py-3 rounded-xl font-medium transition">
          Update Password
        </button>
      </div>
    </div>
  );
};

export default SecuritySettings;
