"use client";

import { useZakat } from "@/context/ZakatContext";
import { Skeleton } from "@/components/ui/skeleton";
import { Header } from "./Header";
import ZakatSummary from "../dashboard/ZakatSummary";
import AssetList from "../dashboard/AssetList";
import SettingsPanel from "../dashboard/SettingsPanel";
import RationaleExplainer from "../dashboard/RationaleExplainer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function DashboardSkeleton() {
    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-3">
                <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
            </div>
            <Card>
                <CardHeader>
                    <Skeleton className="h-7 w-48" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        </div>
    )
}

export default function MainLayout() {
  const { isInitialized } = useZakat();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {!isInitialized ? (
          <DashboardSkeleton />
        ) : (
          <div className="grid gap-6 md:grid-cols-[1fr_340px]">
            <div className="flex flex-col gap-6">
              <ZakatSummary />
              <AssetList />
            </div>
            <div className="flex flex-col gap-6">
              <SettingsPanel />
              <RationaleExplainer />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
