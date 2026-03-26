"use client";

import React, { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

import { useZakat } from "@/context/ZakatContext";
import { getComplianceInfo } from "@/lib/compliance";
import type { Asset, AssetCategory } from "@/lib/types";
import { ASSET_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { categoryIconMap } from "@/components/icons";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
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
import { Checkbox } from "../ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { TooltipProvider } from "../ui/tooltip";

import { CashFields } from "./asset-form-fields/CashFields";
import { MetalFields } from "./asset-form-fields/MetalFields";
import { StockFields } from "./asset-form-fields/StockFields";
import { CryptoFields } from "./asset-form-fields/CryptoFields";
import { RetirementFields } from "./asset-form-fields/RetirementFields";
import { SukukFields } from "./asset-form-fields/SukukFields";
import { OtherFields } from "./asset-form-fields/OtherFields";


export const formSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Name must be at least 2 characters."),
  category: z.enum(['cash', 'gold', 'silver', 'stocks', 'crypto', 'retirement', 'other', 'sukuk']),
  value: z.coerce.number(), // This will be calculated and set programmatically
  isCompliant: z.boolean().default(true),
  meta: z.object({
    // Cash
    currency: z.string().optional(),
    
    // Gold/Silver
    isPersonalUse: z.boolean().optional(),
    weightInGrams: z.coerce.number().optional(),
    purity: z.coerce.number().optional(),
    pricePerGram: z.coerce.number().optional(),

    // Stocks
    ticker: z.string().optional(),
    shares: z.coerce.number().optional(),
    pricePerShare: z.coerce.number().optional(),
    costBasis: z.coerce.number().optional(),

    // Crypto
    token: z.string().optional(),
    quantity: z.coerce.number().optional(),
    pricePerCoin: z.coerce.number().optional(),
    isSpeculative: z.boolean().optional(),

    // Retirement
    accountType: z.string().optional(),
    vestedAmount: z.coerce.number().optional(),
    retirementStatus: z.enum(['pre-retirement', 'post-retirement']).optional(),
    penaltyPercentage: z.coerce.number().optional(),

    // Sukuk
    faceValue: z.coerce.number().optional(),
    marketValue: z.coerce.number().optional(),
    holdingType: z.enum(['trade', 'investment']).optional(),
    maturityDate: z.string().optional(),
  }).default({}),
});

export type AssetFormValues = z.infer<typeof formSchema>;

const FormSection = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn("space-y-4 pt-4 mt-4 border-t", className)}
    >
        {children}
    </motion.div>
);

const FieldWrapper = ({ children, className }: { children: React.ReactNode, className?: string}) => (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 items-start", className)}>
        {children}
    </div>
);

type AssetFormProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  assetId?: string | null;
};

export default function AssetForm({ isOpen, onOpenChange, assetId }: AssetFormProps) {
  const { addAsset, updateAsset, getAssetById, settings } = useZakat();

  const form = useForm<AssetFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "cash",
      value: 0,
      isCompliant: true,
      meta: {
        currency: 'USD',
        retirementStatus: 'pre-retirement',
        penaltyPercentage: 10,
        holdingType: 'trade',
      },
    },
  });
  
  const isEditing = !!assetId;

  const category = useWatch({ control: form.control, name: "category" });
  const formValues = useWatch({ control: form.control });
  
  const complianceInfo = getComplianceInfo(category, form.watch('isCompliant'));
  const calculatedValue = form.watch('value');

  // Load asset data when editing
  useEffect(() => {
    if (isEditing && assetId) {
      const asset = getAssetById(assetId);
      if (asset) {
        form.reset(asset as AssetFormValues);
      }
    } else {
      form.reset({
        name: "",
        category: "cash",
        value: 0,
        isCompliant: true,
        meta: {
            currency: 'USD',
            retirementStatus: 'pre-retirement',
            penaltyPercentage: 10,
            holdingType: 'trade',
            pricePerGram: category === 'gold' ? settings.goldPricePerGram : settings.silverPricePerGram,
        },
      });
    }
  }, [assetId, isOpen, form, getAssetById, isEditing, category, settings]);

  // Real-time calculations
  useEffect(() => {
      let totalValue = 0;
      const meta = formValues.meta;
      switch(formValues.category) {
          case 'cash':
              totalValue = formValues.value || 0; // In cash, value is entered directly
              break;
          case 'gold':
          case 'silver':
              totalValue = (meta?.weightInGrams || 0) * (meta?.pricePerGram || 0) * (meta?.purity || 1);
              break;
          case 'stocks':
              totalValue = (meta?.shares || 0) * (meta?.pricePerShare || 0);
              break;
          case 'crypto':
              totalValue = (meta?.quantity || 0) * (meta?.pricePerCoin || 0);
              break;
          case 'retirement':
              totalValue = formValues.value || 0; // Value is entered directly
              break;
          case 'sukuk':
              totalValue = meta?.marketValue || 0;
              break;
          case 'other':
              totalValue = formValues.value || 0;
              break;
      }
      if (form.getValues('value') !== totalValue) {
        form.setValue('value', totalValue, { shouldValidate: true });
      }
  }, [formValues, form]);


  function onSubmit(values: AssetFormValues) {
    const assetData: Omit<Asset, 'id'> = {
        name: values.name,
        category: values.category,
        value: values.value,
        isCompliant: values.isCompliant,
        meta: values.meta,
    }

    if (isEditing && assetId) {
        updateAsset({ id: assetId, ...assetData });
    } else {
        addAsset(assetData);
    }
    onOpenChange(false);
  }

  const renderCategoryFields = (category: AssetCategory) => {
    switch (category) {
      case 'cash': return <CashFields control={form.control} />;
      case 'other': return <OtherFields control={form.control} />;
      case 'gold':
      case 'silver': return <MetalFields control={form.control} category={category} settings={settings} />;
      case 'stocks': return <StockFields control={form.control} />;
      case 'crypto': return <CryptoFields control={form.control} />;
      case 'retirement': return <RetirementFields form={form} />;
      case 'sukuk': return <SukukFields control={form.control} />;
      default: return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline">{isEditing ? 'Edit Asset' : 'Add New Asset'}</DialogTitle>
          <DialogDescription>
            Enter the details of your asset to calculate its Zakat.
          </DialogDescription>
        </DialogHeader>
        <TooltipProvider>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-4">
              
              <FormSection className="!pt-0 !mt-0 !border-0">
                <h3 className="text-sm font-medium text-muted-foreground pb-2">Basic Information</h3>
                <FieldWrapper>
                    <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Asset Name</FormLabel><FormControl><Input placeholder="e.g., Savings Account" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="category" render={({ field }) => (<FormItem><FormLabel>Asset Category</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl><SelectContent>{ASSET_CATEGORIES.map(cat => (<SelectItem key={cat.value} value={cat.value}><div className="flex items-center gap-2">{React.cloneElement(categoryIconMap[cat.value], {className: "h-4 w-4"})}<span>{cat.label}</span></div></SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
                </FieldWrapper>
              </FormSection>

              <AnimatePresence mode="wait">
                  <FormSection key={category}>
                    <h3 className="text-sm font-medium text-muted-foreground pb-2">Asset Details</h3>
                    {renderCategoryFields(category)}
                  </FormSection>
              </AnimatePresence>

              <FormSection>
                  <div className="p-4 bg-muted/50 rounded-lg">
                      <FormLabel className="text-xs text-muted-foreground">CALCULATED TOTAL VALUE</FormLabel>
                      <p className="text-2xl font-bold font-headline text-primary text-glow-gold">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(calculatedValue)}
                      </p>
                      <FormDescription className="text-xs">This is the total market value of the asset. Zakatable value may differ based on Fiqh rules.</FormDescription>
                  </div>
              </FormSection>

              <FormSection>
                  <FormField control={form.control} name="isCompliant" render={({ field }) => (<FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>Sharia-compliant?</FormLabel><FormDescription>Uncheck this if the asset is involved in impermissible activities.</FormDescription></div></FormItem>)} />
                  {complianceInfo && (
                  <Alert variant={complianceInfo.severity === 'error' ? 'destructive' : 'warning'} className="mt-4">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertTitle>
                          {complianceInfo.severity === 'error' ? 'Compliance Issue' : 'Compliance Advisory'}
                      </AlertTitle>
                      <AlertDescription>
                          {complianceInfo.short}
                      </AlertDescription>
                  </Alert>
                  )}
              </FormSection>

              <DialogFooter className="mt-6 pt-4 border-t sticky bottom-0 bg-background py-4">
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit">{isEditing ? 'Save Changes' : 'Add Asset'}</Button>
              </DialogFooter>
            </form>
          </Form>
        </TooltipProvider>
      </DialogContent>
    </Dialog>
  );
}

    