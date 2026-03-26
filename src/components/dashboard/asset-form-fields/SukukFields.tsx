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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { AssetFormValues } from "../AssetForm";
import { cn } from "@/lib/utils";

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 items-start", className)}>
        {children}
    </div>
);

export function SukukFields({ control }: { control: Control<AssetFormValues> }) {
  return (
    <FieldWrapper>
        <FormField control={control} name="meta.faceValue" render={({ field }) => (<FormItem><FormLabel>Face Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.marketValue" render={({ field }) => (<FormItem><FormLabel>Current Market Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={control} name="meta.maturityDate" render={({ field }) => (<FormItem><FormLabel>Maturity Date (Optional)</FormLabel><FormControl><Input type="date" {...field} /></FormControl></FormItem>)} />
        <FormField control={control} name="meta.holdingType" render={({ field }) => (<FormItem className="space-y-3"><FormLabel>Holding Purpose</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="trade" /></FormControl><FormLabel className="font-normal">For Trading</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="investment" /></FormControl><FormLabel className="font-normal">For Investment</FormLabel></FormItem></RadioGroup></FormControl></FormItem>)} />
    </FieldWrapper>
  );
}
