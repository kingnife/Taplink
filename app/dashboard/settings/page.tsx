"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

import {
  merchantProfile,
  notificationPreferences,
  settingsTabs,
} from "@/app/Data";

import BusinessProfile from "./components/BusinessProfile";
import NotificationSettings from "./components/NotificationSettings";
import Settlements from "./components/Settlements";
import TeamManagement from "./components/TeamManagement";
import SecuritySettings from "./components/SecuritySettings";

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [editMode, setEditMode] = useState(false);

  const [profile, setProfile] = useState(merchantProfile);

  const [notifications, setNotifications] = useState(
    notificationPreferences
  );

  const handleProfileChange = (
    field: keyof typeof profile,
    value: string
  ) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleNotification = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id
          ? {
              ...notification,
              enabled: !notification.enabled,
            }
          : notification
      )
    );
  };

  const saveProfile = () => {
    setEditMode(false);
  };

  return (
    <main className="min-h-screen w-full bg-[#F9FAF3] text-[#14151A]">
      {/* =========================
          PAGE HEADER
      ========================= */}

      <header className="border-b-4 border-black px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Merchant Settings</h1>

            <p className="mt-1 text-[9px] tracking-[0.15em] text-neutral-600">
              CONFIGURATION & ACCESS CONTROL
            </p>
          </div>

          <Button
            variant="outline"
            className="flex w-fit items-center gap-2 rounded-none border-2 border-black px-3 py-1.5 text-[10px] font-bold shadow-[5px_5px_0px_#111] transition-all hover:translate-x-[-1px] hover:translate-y-[-3px] hover:bg-yellow-400 hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[4px] active:translate-y-[-1px] active:shadow-none"
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            SYSTEM ONLINE
          </Button>
        </div>
      </header>

      {/* =========================
          SETTINGS CONTENT
      ========================= */}

      <div className="w-full p-4 sm:p-6 lg:p-8">
        <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-4">
          {/* =========================
              SETTINGS NAVIGATION
          ========================= */}

          <aside className="flex min-w-0 flex-row gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0">
            {settingsTabs.map((tab) => {
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    min-w-[145px]
                    border-2
                    px-3
                    py-2.5
                    text-left
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-wide
                    transition-all
                    lg:min-w-0
                    ${
                      active
                        ? "border-black bg-yellow-400 shadow-[4px_4px_0_0_#111]"
                        : "border-black bg-[#F9FAF3] hover:bg-[#E9E9E2]"
                    }
                  `}
                >
                  {tab.label}
                </button>
              );
            })}
          </aside>

          {/* =========================
              SETTINGS PANEL
          ========================= */}

          <section className="min-w-0 border-2 border-black bg-[#F9FAF3] p-4 shadow-[5px_5px_0_0_#111] md:p-5">
            {activeTab === "profile" && (
              <BusinessProfile
                profile={profile}
                editMode={editMode}
                setEditMode={setEditMode}
                handleProfileChange={handleProfileChange}
                saveProfile={saveProfile}
              />
            )}

            {activeTab === "notifications" && (
              <NotificationSettings
                notifications={notifications}
                toggleNotification={toggleNotification}
              />
            )}

            {activeTab === "settlements" && <Settlements />}

            {activeTab === "team" && <TeamManagement />}

            {activeTab === "security" && <SecuritySettings />}
          </section>
        </div>
      </div>
    </main>
  );
};

export default SettingsPage;
