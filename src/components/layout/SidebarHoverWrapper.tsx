import { useSidebar } from "@/components/ui/sidebar";

interface Props {
  children: React.ReactNode;
}

export function SidebarHoverWrapper({ children }: Props) {
  const { setOpen } = useSidebar();

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
    </div>
  );
}
