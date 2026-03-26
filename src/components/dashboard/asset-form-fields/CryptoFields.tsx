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
import type { AssetFormValues } from "../AssetForm";
import { cn } from "@/lib/utils";
import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 items-start", className)}>
        {children}
    </div>
);

const HelperTooltip = ({text}: {text: string}) => (
    <Tooltip>
        <TooltipTrigger type="button" asChild>
            <HelpCircle className="h-4 w-4 text-muted-foreground ml-1 cursor-help" />
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
            <p>{text}</p>
        </TooltipContent>
    </Tooltip>
);

export function CryptoFields({ control }: { control: Control<AssetFormValues> }) {
  return (
    <FieldWrapper>
        <FormField control={control} name="meta.token" render={({ field }) => (<FormItem><FormLabel>Token Symbol</FormLabel><FormControl><Input placeholder="BTC" {...field} /></FormControl></FormItem>)} />
        <FormField control={control} name="meta.quantity" render={({ field }) => (<FormItem><FormLabel>Quantity</FormLabel><FormControl><Input type="number" placeholder="2.5" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.pricePerCoin" render={({ field }) => (<FormItem><FormLabel>Price Per Coin</FormLabel><FormControl><Input type="number" placeholder="40000" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.costBasis" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Cost Basis <HelperTooltip text="Optional: The original value of an asset for tax purposes." /></FormLabel><FormControl><Input type="number" placeholder="5000" {...field} /></FormControl></FormItem>)} />
        <FormField control={control} name="meta.isSpeculative" render={({ field }) => (<FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 md:col-span-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>High-Risk / Speculative?</FormLabel><FormMessage /></div></FormItem>)} />
    </FieldWrapper>
  );
}
