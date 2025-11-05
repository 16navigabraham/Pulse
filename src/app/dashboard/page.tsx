//src/app/dashboard/page.tsx
import { Header } from "@/components/layout/header";
import { PortfolioChart } from "@/components/dashboard/portfolio-chart";
import { Positions } from "@/components/dashboard/positions";
import { ActiveOrders } from "@/components/dashboard/active-orders";
import { Vaults } from "@/components/dashboard/vaults";

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3">
            <PortfolioChart />
          </div>
          <div className="lg:col-span-2">
            <Positions />
          </div>
          <div className="lg:col-span-1">
            <ActiveOrders />
          </div>
          <div className="lg:col-span-3">
            <Vaults />
          </div>
        </div>
      </main>
      <footer className="p-4 text-center text-sm text-muted-foreground">
        powered by Raindex
      </footer>
    </div>
  );
}
