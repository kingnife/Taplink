import { SpotlightNavbar } from "@/components/ui/spotlight-navbar";
import { navItems, navButtons } from "@/app/Data";

export default function Navbar() {
  return (
    <SpotlightNavbar
      items={navItems}
      buttons={navButtons}
      className="relative -top-10"
    />
  );
}