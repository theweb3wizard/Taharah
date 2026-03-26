"use client";

import { useZakat } from "@/context/ZakatContext";
import { Skeleton } from "@/components/ui/skeleton";
import ZakatSummary from "../dashboard/ZakatSummary";
import AssetList from "../dashboard/AssetList";
import SettingsPanel from "../dashboard/SettingsPanel";
import RationaleExplainer from "../dashboard/RationaleExplainer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { FileText, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

function DashboardSkeleton() {
    return (
        <div className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card><CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader><CardContent><Skeleton className="h-8 w-1/2" /></CardContent></Card>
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
  const { isInitialized, saveCalculationToHistory } = useZakat();
  const { toast } = useToast();

  const handleSave = () => {
    saveCalculationToHistory();
    toast({
      title: "Calculation Saved",
      description: "Your current portfolio has been saved to your history.",
    });
  };

  return (
    <main id="calculator" className="flex flex-1 flex-col gap-4 md:gap-8 rounded-lg border bg-card text-card-foreground shadow-sm p-4 md:p-8">
        <div className="flex items-center justify-between gap-4">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Your Zakat Dashboard</h1>
            <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save to History
                </Button>
                <Link href="/report" passHref>
                  <Button>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Report
                  </Button>
                </Link>
            </div>
        </div>
        {!isInitialized ? (
          <DashboardSkeleton />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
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
  );
}
