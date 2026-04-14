import { Navigate } from "react-router-dom";
import { isAuthenticated } from "@/services/authService";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { SidebarHoverWrapper } from "./SidebarHoverWrapper";

interface Props {
  children: React.ReactNode;
}

export default function ProtectedLayout({ children }: Props) {
  if (!isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

  return (
    <SidebarProvider defaultOpen={false}>
      <div className="min-h-screen h-screen flex w-full overflow-hidden">
        <SidebarHoverWrapper>
          <AppSidebar />
        </SidebarHoverWrapper>
        <div className="flex-1 flex flex-col min-w-0 h-screen">
          <header className="h-14 flex items-center border-b bg-card px-4 shrink-0">
            <SidebarTrigger />
          </header>
          <main className="flex-1 p-6 overflow-hidden">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
