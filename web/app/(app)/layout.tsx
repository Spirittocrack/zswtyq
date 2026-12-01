// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Providers } from "@/components/Providers";
import { AccountProvider } from "@/components/terminal/AccountProvider";
import { AppShell } from "@/components/shell/AppShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <AccountProvider>
        <AppShell>{children}</AppShell>
      </AccountProvider>
    </Providers>
  );
}
