"use client";

import { useTransition } from "react";
import { useZakat } from "@/context/ZakatContext";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/Logo";
import { generateZakatPDF } from "@/lib/pdf";

export default function ReportView() {
  const { isInitialized, assets, settings, nisab, totalZakatableAssets, zakatDue } = useZakat();
  const [isPending, startTransition] = useTransition();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };
  
  const todayGregorian = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const todayHijri = new Intl.DateTimeFormat('en-US-u-ca-islamic', {day: 'numeric', month: 'long', year: 'numeric'}).format(new Date());


  const handleDownload = () => {
    startTransition(async () => {
      await generateZakatPDF(assets, settings, nisab, totalZakatableAssets, zakatDue);
    });
  }

  if (!isInitialized) {
    return (
        <div className="max-w-4xl mx-auto p-8 bg-background text-foreground">
            <Skeleton className="h-10 w-1/2 mb-4" />
            <Skeleton className="h-4 w-1/4 mb-8" />
            <div className="space-y-8">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-32 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <Logo />
            <p className="text-muted-foreground mt-2">Zakat Calculation Report</p>
            <p className="text-sm text-muted-foreground">Generated on: {todayGregorian} / {todayHijri}</p>
          </div>
          <Button onClick={handleDownload} disabled={isPending}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            Download PDF
          </Button>
        </div>

        <div className="space-y-8">
          {/* Summary Section */}
          <section className="p-6 border rounded-lg">
            <h2 className="text-2xl font-headline mb-4 border-b pb-2">Zakat Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fiqh School:</span>
                <span className="font-medium">{settings.fiqhSchool}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nisab Threshold:</span>
                <span className="font-medium">{formatCurrency(nisab)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Zakatable Assets:</span>
                <span className="font-medium">{formatCurrency(totalZakatableAssets)}</span>
              </div>
              <div className="flex justify-between text-primary font-bold text-xl">
                <span>Total Zakat Due:</span>
                <span>{formatCurrency(zakatDue)}</span>
              </div>
            </div>
          </section>

          {/* Asset Breakdown Section */}
          <section>
            <h2 className="text-2xl font-headline mb-4 border-b pb-2">Asset Breakdown</h2>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-4 text-left font-medium">Asset Name</th>
                    <th className="p-4 text-left font-medium">Category</th>
                    <th className="p-4 text-right font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.id} className="border-b last:border-0">
                      <td className="p-4">{asset.name}</td>
                      <td className="p-4 capitalize">{asset.category}</td>
                      <td className="p-4 text-right">{formatCurrency(asset.value)}</td>
                    </tr>
                  ))}
                   {assets.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-4 text-center text-muted-foreground">
                        No assets were recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot className="bg-muted/50 font-bold">
                    <tr>
                        <td colSpan={2} className="p-4 text-right">Total Asset Value:</td>
                        <td className="p-4 text-right">{formatCurrency(assets.reduce((sum, a) => sum + a.value, 0))}</td>
                    </tr>
                </tfoot>
              </table>
            </div>
          </section>

          <footer className="pt-8 text-center text-sm text-muted-foreground">
            <p>This report was generated by Taharah. It is intended for personal record-keeping.</p>
            <p>This is a preview of your report. Click "Download PDF" for a complete file.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
