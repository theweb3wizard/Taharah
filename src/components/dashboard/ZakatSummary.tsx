"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useZakat } from "@/context/ZakatContext";

export default function ZakatSummary() {
  const { nisab, totalZakatableAssets, zakatDue } = useZakat();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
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
    </div>
  );
}
