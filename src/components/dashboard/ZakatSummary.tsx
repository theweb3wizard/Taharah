"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useZakat } from "@/context/ZakatContext";
import { AlertTriangle } from "lucide-react";

export default function ZakatSummary() {
  const { nisab, totalZakatableAssets, zakatDue, assets } = useZakat();

  const flaggedAssetsCount = assets.filter(asset => !asset.isCompliant).length;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Nisab Threshold</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {formatCurrency(nisab)}
          </div>
          <p className="text-xs text-muted-foreground">The minimum wealth for Zakat</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Zakatable Assets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {formatCurrency(totalZakatableAssets)}
          </div>
          <p className="text-xs text-muted-foreground">Your total wealth liable for Zakat</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-primary">Zakat Due</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-primary">
            {formatCurrency(zakatDue)}
          </div>
          <p className="text-xs text-muted-foreground">Your total Zakat obligation (2.5%)</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Compliance Review</CardTitle>
          <AlertTriangle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            {flaggedAssetsCount}
          </div>
          <p className="text-xs text-muted-foreground">
            {flaggedAssetsCount === 1 ? 'asset requires' : 'assets require'} review
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
