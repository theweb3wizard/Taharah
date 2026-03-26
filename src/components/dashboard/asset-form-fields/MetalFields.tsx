"use client";

import { Control } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GOLD_PURITIES } from "@/lib/constants";
import type { AssetFormValues } from "../AssetForm";
import { cn } from "@/lib/utils";
import type { Settings } from "@/lib/types";
import { FormDescription } from "@/components/ui/form";

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 items-start", className)}>
        {children}
    </div>
);

export function MetalFields({ control, category, settings }: { control: Control<AssetFormValues>, category: 'gold' | 'silver', settings: Settings }) {
  return (
    <FieldWrapper>
        <FormField control={control} name="meta.weightInGrams" render={({ field }) => (<FormItem><FormLabel>Weight (grams)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.pricePerGram" render={({ field }) => (<FormItem><FormLabel>Price Per Gram</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormDescription>Current market price is ${category === 'gold' ? settings.goldPricePerGram : settings.silverPricePerGram}/g</FormDescription><FormMessage /></FormItem>)} />
        { category === 'gold' && <FormField control={control} name="meta.purity" render={({ field }) => (<FormItem><FormLabel>Purity</FormLabel><Select onValueChange={(v) => field.onChange(parseFloat(v))} defaultValue={String(field.value)}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent>{GOLD_PURITIES.map(p => <SelectItem key={p.label} value={String(p.value)}>{p.label}</SelectItem>)}</SelectContent></Select></FormItem>)} />}
        <FormField control={control} name="meta.isPersonalUse" render={({ field }) => (<FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 md:col-span-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>For Personal Use?</FormLabel><FormDescription>Check if this is jewelry for personal adornment.</FormDescription></div></FormItem>)} />
    </FieldWrapper>
  );
}
