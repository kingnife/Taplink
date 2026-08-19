interface NotificationSettingsProps {
  notifications: typeof notificationPreferences;
  toggleNotification: (id: string) => void;
}

const NotificationSettings = ({
  notifications,
  toggleNotification,
}: NotificationSettingsProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-[Space_Grotesk] text-base font-semibold">
          Notification Preferences
        </h2>
      </div>

      <div className="overflow-hidden border border-[#C9CDBE]">
        {notifications.map((notification, index) => (
          <div
            key={notification.id}
            className={`
              flex
              items-center
              justify-between
              gap-4
              px-3
              py-3
              ${
                index !== notifications.length - 1
                  ? "border-b border-[#C9CDBE]"
                  : ""
              }
            `}
          >
            <div>
              <p className="font-[Space_Grotesk] text-[11px] font-bold">
                {notification.title}
              </p>

              <p className="mt-0.5 font-mono text-[8px] text-[#807660]">
                {notification.description}
              </p>
            </div>

            <button
              disabled={notification.disabled}
              onClick={() => toggleNotification(notification.id)}
              className={`
                relative
                h-4
                w-8
                shrink-0
                rounded-full
                border
                border-[#14151A]
                transition-colors
                ${
                  notification.enabled
                    ? "bg-[#F5C518]"
                    : "bg-[#D9DBD4]"
                }
                ${
                  notification.disabled
                    ? "cursor-not-allowed opacity-70"
                    : ""
                }
              `}
            >
              <span
                className={`
                  absolute
                  top-[2px]
                  h-2.5
                  w-2.5
                  rounded-full
                  bg-white
                  transition-transform
                  ${
                    notification.enabled
                      ? "translate-x-[16px]"
                      : "translate-x-[2px]"
                  }
                `}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationSettings;