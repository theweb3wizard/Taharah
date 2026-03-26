"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
import { ASSET_CATEGORIES, CURRENCIES, GOLD_PURITIES, RETIREMENT_ACCOUNTS } from "@/lib/constants";
import type { Asset, AssetCategory } from "@/lib/types";
import { useZakat } from "@/context/ZakatContext";
import { Checkbox } from "../ui/checkbox";
import { useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertTriangle, HelpCircle } from "lucide-react";
import { getComplianceInfo } from "@/lib/compliance";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { AnimatePresence, motion } from "framer-motion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { cn } from "@/lib/utils";


const formSchema = z.object({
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

type AssetFormValues = z.infer<typeof formSchema>;

type AssetFormProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  assetId?: string | null;
};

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
  const isCompliant = useWatch({ control: form.control, name: "isCompliant" });
  const formValues = useWatch({ control: form.control });
  
  const complianceInfo = getComplianceInfo(category, isCompliant);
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
        case 'cash':
        case 'other':
            return (
                <FieldWrapper>
                    <FormField
                      control={form.control}
                      name="value"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Amount</FormLabel>
                          <FormControl><Input type="number" placeholder="10000" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    {category === 'cash' &&
                        <FormField
                            control={form.control}
                            name="meta.currency"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Currency</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                        <SelectContent>{CURRENCIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                                    </Select>
                                </FormItem>
                            )}
                        />
                    }
                </FieldWrapper>
            );
        case 'gold':
        case 'silver':
            return (
                <FieldWrapper>
                    <FormField control={form.control} name="meta.weightInGrams" render={({ field }) => (<FormItem><FormLabel>Weight (grams)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.pricePerGram" render={({ field }) => (<FormItem><FormLabel>Price Per Gram</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.purity" render={({ field }) => (<FormItem><FormLabel>Purity</FormLabel><Select onValueChange={(v) => field.onChange(parseFloat(v))} defaultValue={String(field.value)}><FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl><SelectContent>{GOLD_PURITIES.map(p => <SelectItem key={p.label} value={String(p.value)}>{p.label}</SelectItem>)}</SelectContent></Select></FormItem>)} />
                    <FormField control={form.control} name="meta.isPersonalUse" render={({ field }) => (<FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 md:col-span-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>For Personal Use?</FormLabel><FormDescription>Check if this is jewelry for personal adornment.</FormDescription></div></FormItem>)} />
                </FieldWrapper>
            )
        case 'stocks':
            return (
                <FieldWrapper>
                    <FormField control={form.control} name="meta.ticker" render={({ field }) => (<FormItem><FormLabel>Ticker Symbol</FormLabel><FormControl><Input placeholder="AAPL" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="meta.shares" render={({ field }) => (<FormItem><FormLabel>Number of Shares</FormLabel><FormControl><Input type="number" placeholder="50" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.pricePerShare" render={({ field }) => (<FormItem><FormLabel>Price Per Share</FormLabel><FormControl><Input type="number" placeholder="170.00" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.costBasis" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Cost Basis <HelperTooltip text="Optional: The original value of an asset for tax purposes." /></FormLabel><FormControl><Input type="number" placeholder="5000" {...field} /></FormControl></FormItem>)} />
                </FieldWrapper>
            )
        case 'crypto':
            return (
                <FieldWrapper>
                    <FormField control={form.control} name="meta.token" render={({ field }) => (<FormItem><FormLabel>Token Symbol</FormLabel><FormControl><Input placeholder="BTC" {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="meta.quantity" render={({ field }) => (<FormItem><FormLabel>Quantity</FormLabel><FormControl><Input type="number" placeholder="2.5" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.pricePerCoin" render={({ field }) => (<FormItem><FormLabel>Price Per Coin</FormLabel><FormControl><Input type="number" placeholder="40000" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.isSpeculative" render={({ field }) => (<FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><div className="space-y-1 leading-none"><FormLabel>High-Risk / Speculative?</FormLabel></div></FormItem>)} />
                </FieldWrapper>
            )
        case 'retirement':
            return (
                <FieldWrapper className="md:grid-cols-1">
                    <FormField control={form.control} name="meta.accountType" render={({ field }) => (<FormItem><FormLabel>Account Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select account type..." /></SelectTrigger></FormControl><SelectContent>{RETIREMENT_ACCOUNTS.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent></Select></FormItem>)} />
                    <FormField control={form.control} name="value" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Total Account Value<HelperTooltip text="The current total balance of the account." /></FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="meta.vestedAmount" render={({ field }) => (<FormItem><FormLabel className="flex items-center">Vested Amount<HelperTooltip text="The amount you are entitled to if you leave your job today." /></FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    
                    <FormField control={form.control} name="meta.retirementStatus" render={({ field }) => (<FormItem className="space-y-3"><FormLabel>Retirement Status</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="pre-retirement" /></FormControl><FormLabel className="font-normal">Pre-Retirement</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="post-retirement" /></FormControl><FormLabel className="font-normal">Post-Retirement</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>)} />
                    {form.watch('meta.retirementStatus') === 'pre-retirement' && (
                        <FormField control={form.control} name="meta.penaltyPercentage" render={({ field }) => (<FormItem><FormLabel>Early Withdrawal Penalty (%)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    )}
                </FieldWrapper>
            )
        case 'sukuk':
            return (
                <FieldWrapper>
                     <FormField control={form.control} name="meta.faceValue" render={({ field }) => (<FormItem><FormLabel>Face Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="meta.marketValue" render={({ field }) => (<FormItem><FormLabel>Current Market Value</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="meta.maturityDate" render={({ field }) => (<FormItem><FormLabel>Maturity Date (Optional)</FormLabel><FormControl><Input type="date" {...field} /></FormControl></FormItem>)} />
                     <FormField control={form.control} name="meta.holdingType" render={({ field }) => (<FormItem className="space-y-3"><FormLabel>Holding Purpose</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="trade" /></FormControl><FormLabel className="font-normal">For Trading</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="investment" /></FormControl><FormLabel className="font-normal">For Investment</FormLabel></FormItem></RadioGroup></FormControl></FormItem>)} />
                </FieldWrapper>
            )
        default: return null;
    }
  }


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
            <FieldWrapper>
                <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel>Asset Name</FormLabel><FormControl><Input placeholder="e.g., Savings Account" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="category" render={({ field }) => (<FormItem><FormLabel>Asset Category</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl><SelectContent>{ASSET_CATEGORIES.map(cat => (<SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
            </FieldWrapper>

            <AnimatePresence mode="wait">
                <FormSection key={category}>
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
              <Button type="submit">{isEditing ? 'Save Changes' : 'Add Asset'}</Button>
            </DialogFooter>
          </form>
        </Form>
        </TooltipProvider>
      </DialogContent>
    </Dialog>
  );
}
