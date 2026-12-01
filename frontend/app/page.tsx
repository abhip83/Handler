import { AppShell } from "@/components/layout/app-shell";
import { DashboardContainer } from "@/components/dashboard/dashboard-container";

export default function Home() {
  return (
    <AppShell>
      <DashboardContainer />
    </AppShell>
  );
}
