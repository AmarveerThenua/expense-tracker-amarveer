
const AccountSettings = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold">Account Settings</h2>
      <p className="text-gray-500 text-sm mt-1">
        Manage your financial preferences
      </p>

      <div className="mt-7 space-y-6">
        <div>
          <label className="text-sm text-gray-400">Currency</label>
          <select className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none">
            <option value="INR">INR - Indian Rupee (₹)</option>
            <option value="USD">USD - US Dollar ($)</option>
            <option value="EUR">EUR - Euro (€)</option>
            <option value="GBP">GBP - British Pound (£)</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-400">Language</label>
          <select className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-400">First Day of Week</label>
          <select className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none">
            <option>Monday</option>
            <option>Sunday</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AccountSettings;
