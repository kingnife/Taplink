import { securitySettings } from "@/app/Data";
import { Check, Lock, Shield } from "lucide-react";

const SecuritySettings = () => {
  const securityItems = [
    {
      title: "Two-Factor Authentication",
      description: "Protect your merchant account with an additional login step.",
      enabled: securitySettings.twoFactorAuthentication,
    },
    {
      title: "Login Notifications",
      description: "Receive notifications when a new login occurs.",
      enabled: securitySettings.loginNotifications,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Shield size={17} />

        <h2 className="font-[Space_Grotesk] text-base font-semibold">
          Security
        </h2>
      </div>

      <div className="flex flex-col border border-[#C9CDBE]">
        {securityItems.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between gap-5 border-b border-[#C9CDBE] p-4 last:border-b-0"
          >
            <div>
              <h3 className="font-[Space_Grotesk] text-[11px] font-bold">
                {item.title}
              </h3>

              <p className="mt-1 max-w-lg font-mono text-[8px] text-[#807660]">
                {item.description}
              </p>
            </div>

            {item.enabled && (
              <div className="flex items-center gap-1 font-mono text-[8px] font-bold uppercase text-[#22C55E]">
                <Check size={11} />
                Enabled
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 border border-[#C9CDBE] bg-[#E8E9E2] p-4">
        <Lock size={18} />

        <div>
          <p className="font-[Space_Grotesk] text-[11px] font-bold">
            Session Timeout
          </p>

          <p className="font-mono text-[8px] text-[#807660]">
            Automatically end inactive sessions after{" "}
            {securitySettings.sessionTimeout}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;