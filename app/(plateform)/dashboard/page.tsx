import ChartPanel from "@/composants/ChartPanel";
import RecentTransactions from "@/composants/RecentTransactions";
import ForecastCard from "@/composants/ForecastCard";
import SavingsGoalCard from "@/composants/SavingsGoalCard";
import AlertsCard from "@/composants/AlertsCard";
import QuickTipCard from "@/composants/QuickTipCard";
import DuesCard from "@/composants/DuesCard";

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-6">
      {/* TOP ROW */}
      <section className="col-span-12 lg:col-span-8">
        <ChartPanel />
      </section>
      <aside className="col-span-12 lg:col-span-4">
        <RecentTransactions />
      </aside>

      {/* SECOND ROW (sous le ChartPanel) */}
      <section className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <ForecastCard />
        <SavingsGoalCard />
      </section>

      {/* RIGHT COLUMN — actions / monitoring (sous les transactions) */}
      <aside className="col-span-12 lg:col-span-4 space-y-6 lg:sticky lg:top-6">
        <AlertsCard />
        <QuickTipCard />
        <DuesCard />
      </aside>
    </div>
  );
}
