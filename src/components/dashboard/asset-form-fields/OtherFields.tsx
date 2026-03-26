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

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 items-start", className)}>
        {children}
    </div>
);

export function OtherFields({ control }: { control: Control<AssetFormValues> }) {
  return (
    <FieldWrapper>
        <FormField
          control={control}
          name="value"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel>Amount</FormLabel>
              <FormControl><Input type="number" placeholder="1000" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
    </FieldWrapper>
  );
}
