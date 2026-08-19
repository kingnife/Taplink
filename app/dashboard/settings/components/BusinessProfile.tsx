import { merchantProfile } from "@/app/Data";
import ProfileInput from "./ProfileInput";
import { Edit3, Save } from "lucide-react";

interface BusinessProfileProps {
  profile: typeof merchantProfile;
  editMode: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  handleProfileChange: (
    field: keyof typeof merchantProfile,
    value: string
  ) => void;
  saveProfile: () => void;
}

const BusinessProfile = ({
  profile,
  editMode,
  setEditMode,
  handleProfileChange,
  saveProfile,
}: BusinessProfileProps) => {
  return (
    <div className="flex flex-col gap-5">
      {/* Header */}

      <div className="flex items-center justify-between">
        <h2 className="font-[Space_Grotesk] text-base font-semibold">
          Business Profile
        </h2>

        <button
          onClick={() => setEditMode(!editMode)}
          className="flex items-center gap-1.5 border border-[#14151A] bg-[#F9FAF3] px-3 py-1.5 font-mono text-[8px] uppercase tracking-wide transition-colors hover:bg-[#E8E9E2]"
        >
          <Edit3 size={11} />

          {editMode ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Profile fields */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ProfileInput
          label="Business Name"
          value={profile.businessName}
          disabled={!editMode}
          onChange={(value) =>
            handleProfileChange("businessName", value)
          }
        />

        <ProfileInput
          label="Merchant ID"
          value={profile.merchantId}
          disabled
        />

        <ProfileInput
          label="Email Address"
          value={profile.email}
          disabled={!editMode}
          onChange={(value) => handleProfileChange("email", value)}
        />

        <ProfileInput
          label="Phone Number"
          value={profile.phone}
          disabled={!editMode}
          onChange={(value) => handleProfileChange("phone", value)}
        />
      </div>

      {/* Save */}

      {editMode && (
        <div className="flex justify-end border-t border-[#C9CDBE] pt-4">
          <button
            onClick={saveProfile}
            className="flex items-center gap-2 bg-[#14151A] px-5 py-2 font-[Space_Grotesk] text-xs font-bold text-[#EDEEE7] shadow-[3px_3px_0_0_#F5C518] transition-transform hover:-translate-y-0.5"
          >
            <Save size={13} />
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
};

export default BusinessProfile;