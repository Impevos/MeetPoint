import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getWorkspaceLabel } from "@/lib/org/context";

/** Route group layout — URL remains /dashboard/* */
export default async function DashboardGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const workspace = await getWorkspaceLabel();

  return (
    <DashboardShell orgName={workspace.orgName} isDemo={workspace.isDemo}>
      {children}
    </DashboardShell>
  );
}
