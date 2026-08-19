interface ProfileInputProps {
  label: string;
  value: string;
  disabled?: boolean;
  onChange?: (value: string) => void;
}

const ProfileInput = ({
  label,
  value,
  disabled = false,
  onChange,
}: ProfileInputProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[8px] font-medium uppercase tracking-wide text-[#4E4633]">
        {label}
      </label>

      <input
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        className={`
          h-8
          border
          border-[#14151A]
          px-2
          font-mono
          text-[10px]
          outline-none
          ${
            disabled
              ? "cursor-not-allowed bg-[#E8E9E2] text-[#807660]"
              : "bg-[#F9FAF3] focus:ring-2 focus:ring-[#F5C518]"
          }
        `}
      />
    </div>
  );
};

export default ProfileInput;