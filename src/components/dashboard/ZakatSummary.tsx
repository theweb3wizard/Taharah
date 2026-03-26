"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useZakat } from "@/context/ZakatContext";
import { AlertTriangle } from "lucide-react";
import { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { cn } from "@/lib/utils";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

const formatInteger = (value: number) => {
  return Math.round(value).toString();
}

function AnimatedCounter({ value, formatFn }: { value: number, formatFn: (v: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previousValue = useRef(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    
    // Animate from the previous value to the new value
    const controls = animate(previousValue.current, value, {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for an "elastic" feel
      onUpdate: (latest) => {
        if(ref.current) {
          ref.current.textContent = formatFn(latest);
        }
      },
    });

    // Update the ref to the current value for the next render's "from"
    previousValue.current = value;
    
    // Stop the animation on unmount
    return () => controls.stop();
  }, [value, formatFn]);

  // Initial render uses the final value to prevent flash of 0
  return <span ref={ref}>{formatFn(value)}</span>;
}


export default function ZakatSummary() {
  const { nisab, totalZakatableAssets, zakatDue, assets } = useZakat();

  const flaggedAssetsCount = assets.filter(asset => !asset.isCompliant).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="transition-all duration-300 hover:shadow-primary/10 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Nisab Threshold</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline">
            <AnimatedCounter value={nisab} formatFn={formatCurrency} />
          </div>
          <p className="text-xs text-muted-foreground">The minimum wealth for Zakat</p>
        </CardContent>
      </Card>
      <Card className="transition-all duration-300 hover:shadow-secondary/10 hover:shadow-lg hover:-translate-y-1 success-glow">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Zakatable Assets</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-secondary-foreground">
            <AnimatedCounter value={totalZakatableAssets} formatFn={formatCurrency} />
          </div>
          <p className="text-xs text-muted-foreground">Your total wealth liable for Zakat</p>
        </CardContent>
      </Card>
      <Card className="transition-all duration-300 bg-primary/10 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-primary">Zakat Due</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold font-headline text-primary text-glow-gold">
            <AnimatedCounter value={zakatDue} formatFn={formatCurrency} />
          </div>
          <p className="text-xs text-muted-foreground">Your total Zakat obligation (2.5%)</p>
        </CardContent>
      </Card>
      <Card className={cn(
          "transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
          flaggedAssetsCount > 0 ? "border-warning/50 hover:shadow-warning/10" : "hover:shadow-accent/10"
          )}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Compliance Review</CardTitle>
          <AlertTriangle className={cn("h-4 w-4 text-muted-foreground", flaggedAssetsCount > 0 && "text-warning")} />
        </CardHeader>
        <CardContent>
          <div className={cn("text-2xl font-bold font-headline", flaggedAssetsCount > 0 && "text-warning")}>
            <AnimatedCounter value={flaggedAssetsCount} formatFn={formatInteger} />
          </div>
          <p className="text-xs text-muted-foreground">
            {flaggedAssetsCount === 1 ? 'asset requires' : 'assets require'} review
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
