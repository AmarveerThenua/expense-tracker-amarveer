
type NotificationSettingsProps = {
  notifications: {
    transactions: boolean;
    budget: boolean;
    updates: boolean;
  };
  setNotifications: React.Dispatch<
    React.SetStateAction<{
      transactions: boolean;
      budget: boolean;
      updates: boolean;
    }>
  >;
};

const NotificationSettings = ({
  notifications,
  setNotifications,
}: NotificationSettingsProps) => {
  const notificationItems = [
    {
      key: "transactions" as const,
      title: "Transaction Alerts",
      description: "Get notified when a transaction is added",
    },
    {
      key: "budget" as const,
      title: "Budget Alerts",
      description: "Receive alerts when you approach your budget",
    },
    {
      key: "updates" as const,
      title: "Product Updates",
      description: "Receive updates about new features",
    },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold">Notifications</h2>
      <p className="text-gray-500 text-sm mt-1">
        Control which notifications you receive
      </p>

      <div className="mt-7 space-y-6">
        {notificationItems.map((item) => (
          <div
            key={item.key}
            className="flex justify-between items-center gap-4 border-b border-gray-800 pb-5"
          >
            <div>
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-1">
                {item.description}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={notifications[item.key]}
              onClick={() =>
                setNotifications((prev) => ({
                  ...prev,
                  [item.key]: !prev[item.key],
                }))
              }
              className={`w-12 h-6 rounded-full p-1 transition ${
                notifications[item.key] ? "bg-[#7B4EF9]" : "bg-gray-700"
              }`}
            >
              <span
                className={`block h-4 w-4 bg-white rounded-full transition-transform ${
                  notifications[item.key]
                    ? "translate-x-6"
                    : "translate-x-0"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationSettings;
