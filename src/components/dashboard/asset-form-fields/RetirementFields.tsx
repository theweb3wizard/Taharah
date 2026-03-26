"use client";

import { UseFormReturn } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { RETIREMENT_ACCOUNTS } from "@/lib/constants";
import type { AssetFormValues } from "../AssetForm";
import { cn } from "@/lib/utils";
import { HelpCircle } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-1 gap-4 items-start", className)}>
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

export function RetirementFields({ form }: { form: UseFormReturn<AssetFormValues> }) {
  return (
    <FieldWrapper>
        <FormField control={form.control} name="meta.accountType" render={({ field }) => (<FormItem><FormLabel>Account Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select account type..." /></SelectTrigger></FormControl><SelectContent>{RETIREMENT_ACCOUNTS.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent></Select></FormItem>)} />
        <FormField control={form.control} name="value" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Total Account Value<HelperTooltip text="The current total balance of the account." /></FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        <FormField control={form.control} name="meta.vestedAmount" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Vested Amount<HelperTooltip text="The amount you are entitled to if you leave your job today." /></FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        
        <FormField control={form.control} name="meta.retirementStatus" render={({ field }) => (<FormItem className="space-y-3"><FormLabel>Retirement Status</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="pre-retirement" /></FormControl><FormLabel className="font-normal">Pre-Retirement</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="post-retirement" /></FormControl><FormLabel className="font-normal">Post-Retirement</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
        {form.watch('meta.retirementStatus') === 'pre-retirement' && (
            <FormField control={form.control} name="meta.penaltyPercentage" render={({ field }) => (<FormItem><FormLabel>Early Withdrawal Penalty (%)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
        )}
    </FieldWrapper>
  );
}
