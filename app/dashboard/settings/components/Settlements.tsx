import { settlementSettings } from "@/app/Data";
import { Wallet } from "lucide-react";

const Settlements = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2">
        <Wallet size={18} />

        <h2 className="font-[Space_Grotesk] text-base font-semibold">
          Settlement Configuration
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="font-mono text-[8px] uppercase tracking-wide text-[#4E4633]">
            Settlement Account
          </label>

          <div className="mt-1 border border-[#14151A] bg-[#E8E9E2] px-3 py-2 font-mono text-[10px]">
            {settlementSettings.settlementAccount}
          </div>
        </div>

        <div>
          <label className="font-mono text-[8px] uppercase tracking-wide text-[#4E4633]">
            Bank Account
          </label>

          <div className="mt-1 border border-[#14151A] bg-[#E8E9E2] px-3 py-2 font-mono text-[10px]">
            {settlementSettings.accountNumber}
          </div>
        </div>

        <div>
          <label className="font-mono text-[8px] uppercase tracking-wide text-[#4E4633]">
            Bank
          </label>

          <div className="mt-1 border border-[#14151A] bg-[#E8E9E2] px-3 py-2 font-mono text-[10px]">
            {settlementSettings.bank}
          </div>
        </div>

        <div>
          <label className="font-mono text-[8px] uppercase tracking-wide text-[#4E4633]">
            Settlement Cycle
          </label>

          <div className="mt-1 border border-[#14151A] bg-[#E8E9E2] px-3 py-2 font-mono text-[10px]">
            {settlementSettings.settlementCycle}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settlements;