
import { FaUser, FaCamera } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const ProfileSettings = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold">Profile Settings</h2>
      <p className="text-gray-500 text-sm mt-1">
        Update your personal information
      </p>

      <div className="flex items-center gap-4 my-7">
        <div className="h-20 w-20 rounded-full bg-[#25213D] text-[#A78BFA] flex items-center justify-center text-3xl">
          <FaUser />
        </div>

        <div>
          <h3 className="font-semibold">Your Profile</h3>
          <p className="text-gray-500 text-sm">
            Update your profile picture
          </p>
          <button className="flex items-center gap-2 text-[#A78BFA] text-sm mt-2">
            <FaCamera /> Upload Photo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-gray-400">Full Name</label>
          <input
            defaultValue="Amarveer"
            className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400">Email Address</label>
          <div className="relative">
            <MdEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div>
          <label className="text-sm text-gray-400">Phone Number</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400">Country</label>
          <input
            defaultValue="India"
            className="w-full mt-2 bg-[#181A2D] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
          />
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
