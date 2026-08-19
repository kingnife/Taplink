import { teamMembers } from "@/app/Data";
import { Users } from "lucide-react";

const TeamManagement = () => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users size={17} />

          <h2 className="font-[Space_Grotesk] text-base font-semibold">
            Team Management
          </h2>
        </div>

        <button className="border border-[#14151A] bg-[#F5C518] px-3 py-1.5 font-[Space_Grotesk] text-[10px] font-bold shadow-[2px_2px_0_0_#14151A] hover:-translate-y-0.5">
          Invite Member
        </button>
      </div>

      <div className="overflow-x-auto border border-[#14151A]">
        <table className="w-full min-w-[550px] border-collapse">
          <thead>
            <tr className="border-b border-[#14151A] bg-[#E8E9E2] text-left">
              <th className="px-3 py-2 font-mono text-[9px] uppercase">
                Name
              </th>

              <th className="px-3 py-2 font-mono text-[9px] uppercase">
                Role
              </th>

              <th className="px-3 py-2 font-mono text-[9px] uppercase">
                Status
              </th>

              <th className="px-3 py-2 text-right font-mono text-[9px] uppercase">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {teamMembers.map((member) => (
              <tr
                key={member.id}
                className="border-b border-[#C9CDBE] last:border-b-0 hover:bg-[#E8E9E2]"
              >
                <td className="px-3 py-3 font-mono text-[10px]">
                  {member.name}
                </td>

                <td className="px-3 py-3 font-mono text-[10px]">
                  {member.role}
                </td>

                <td className="px-3 py-3">
                  <span className="font-mono text-[9px] font-bold text-[#22C55E]">
                    {member.status}
                  </span>
                </td>

                <td className="px-3 py-3 text-right">
                  <button className="font-mono text-[9px] text-[#745B00] underline">
                    Manage
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamManagement;