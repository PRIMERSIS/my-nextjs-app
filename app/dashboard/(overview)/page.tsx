import { fetchCardData, fetchLatestInvoices, fetchRevenue } from "@/app/lib/data";
import React, { Suspense } from "react";
import RevenueChart from "@/app/ui/dashboard/revenue-chart";
import LatestInvoices from "../../ui/dashboard/latest-invoices";
import { Card } from "../../ui/dashboard/cards";
import { lusitana } from "../../ui/fonts";
import { LatestInvoicesSkeleton, RevenueChartSkeleton } from "@/app/ui/skeletons";

async function LatestInvoicesSection() {
  const latestInvoices = await fetchLatestInvoices();
  return <LatestInvoices latestInvoices={latestInvoices} />
}

const Page = async () => {
  // Page-level artificial delay: 10 seconds
  await new Promise((resolve) => setTimeout(resolve, 10000));
  const {
    numberOfCustomers,
    numberOfInvoices,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();
  return (
    <main>
      <h1>Dashboard</h1>
      <div className={`${lusitana.className}mb-4 text-xl md-text-2xl grid gap-6 sm:grid-cols-2 lg:grid-cols-2`}>
        <Card title={"Invoices"} value={numberOfInvoices} type={"invoices"} />
        <Card title={"Customers"} value={numberOfCustomers} type={"customers"} />
        <Card title={"Pending"} value={totalPendingInvoices} type={"pending"} />
        <Card title={"Collected"} value={totalPaidInvoices} type={"collected"} />
      </div>
      <div className={"mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8"}>
        <Suspense fallback ={<RevenueChartSkeleton/>}>
          <RevenueChart />
        </Suspense>
        <Suspense fallback={<LatestInvoicesSkeleton />}> 
          {/* minimal fallback to avoid new files */}
          <LatestInvoicesSection />
        </Suspense>
      </div>
    </main>
  );
};

export default Page;