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

export function StockFields({ control }: { control: Control<AssetFormValues> }) {
  return (
    <FieldWrapper>
        <FormField control={control} name="meta.ticker" render={({ field }) => (<FormItem><FormLabel>Ticker Symbol</FormLabel><FormControl><Input placeholder="AAPL" {...field} /></FormControl></FormItem>)} />
        <FormField control={control} name="meta.shares" render={({ field }) => (<FormItem><FormLabel>Number of Shares</FormLabel><FormControl><Input type="number" placeholder="50" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.pricePerShare" render={({ field }) => (<FormItem><FormLabel>Price Per Share</FormLabel><FormControl><Input type="number" placeholder="170.00" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.costBasis" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Cost Basis <HelperTooltip text="Optional: The original value of an asset for tax purposes." /></FormLabel><FormControl><Input type="number" placeholder="5000" {...field} /></FormControl></FormItem>)} />
    </FieldWrapper>
  );
}
