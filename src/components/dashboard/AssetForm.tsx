"use client";

import { useForm } from "react-hook-form";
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
import { ASSET_CATEGORIES } from "@/lib/constants";
import type { Asset } from "@/lib/types";
import { useZakat } from "@/context/ZakatContext";
import { Checkbox } from "../ui/checkbox";
import { useEffect } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { AlertTriangle } from "lucide-react";
import { getComplianceInfo } from "@/lib/compliance";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  value: z.coerce.number().min(0, "Value must be positive."),
  category: z.enum(['cash', 'gold', 'silver', 'stocks', 'crypto', 'retirement', 'other']),
  isCompliant: z.boolean().default(true),
  // Meta fields for advanced calculations
  isPersonalUse: z.boolean().optional(),
  retirementStatus: z.enum(['pre-retirement', 'post-retirement']).optional(),
  penaltyPercentage: z.coerce.number().min(0).max(100).optional(),
});

type AssetFormProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  assetId?: string | null;
};

export default function AssetForm({ isOpen, onOpenChange, assetId }: AssetFormProps) {
  const { addAsset, updateAsset, getAssetById } = useZakat();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      value: 0,
      category: "cash",
      isCompliant: true,
      isPersonalUse: false,
      retirementStatus: 'pre-retirement',
      penaltyPercentage: 10,
    },
  });
  
  const isEditing = !!assetId;

  const category = form.watch("category");
  const isCompliant = form.watch("isCompliant");
  const retirementStatus = form.watch("retirementStatus");
  const complianceInfo = getComplianceInfo(category, isCompliant);

  useEffect(() => {
    if (isEditing && assetId) {
      const asset = getAssetById(assetId);
      if (asset) {
        form.reset({
          ...asset,
          isPersonalUse: asset.meta?.isPersonalUse || false,
          retirementStatus: asset.meta?.retirementStatus || 'pre-retirement',
          penaltyPercentage: asset.meta?.penaltyPercentage || 10,
        });
      }
    } else {
      form.reset({
        name: "",
        value: 0,
        category: "cash",
        isCompliant: true,
        isPersonalUse: false,
        retirementStatus: 'pre-retirement',
        penaltyPercentage: 10,
      });
    }
  }, [assetId, isOpen, form, getAssetById, isEditing]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    const assetData: Omit<Asset, 'id'> = {
        name: values.name,
        value: values.value,
        category: values.category,
        isCompliant: values.isCompliant,
        meta: {}
    }

    if (values.category === 'gold' || values.category === 'silver') {
      assetData.meta!.isPersonalUse = values.isPersonalUse;
    }
    if (values.category === 'retirement') {
      assetData.meta!.retirementStatus = values.retirementStatus;
      if (values.retirementStatus === 'pre-retirement') {
        assetData.meta!.penaltyPercentage = values.penaltyPercentage;
      }
    }

    if (isEditing && assetId) {
        updateAsset({ id: assetId, ...assetData });
    } else {
        addAsset(assetData);
    }
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">{isEditing ? 'Edit Asset' : 'Add New Asset'}</DialogTitle>
          <DialogDescription>
            Enter the details of your asset to calculate its Zakat.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asset Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Savings Account" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Value (in USD)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="10000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asset Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an asset category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ASSET_CATEGORIES.map(cat => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {(category === 'gold' || category === 'silver') && (
              <FormField
                control={form.control}
                name="isPersonalUse"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>For Personal Use?</FormLabel>
                      <FormDescription>Check if this is for personal adornment.</FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            )}

            {category === 'retirement' && (
              <div className="space-y-4 rounded-md border p-4">
                <FormField
                  control={form.control}
                  name="retirementStatus"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Retirement Status</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl><RadioGroupItem value="pre-retirement" /></FormControl>
                            <FormLabel className="font-normal">Pre-Retirement</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl><RadioGroupItem value="post-retirement" /></FormControl>
                            <FormLabel className="font-normal">Post-Retirement</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {retirementStatus === 'pre-retirement' && (
                  <FormField
                    control={form.control}
                    name="penaltyPercentage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Early Withdrawal Penalty (%)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="10" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </div>
            )}


            <FormField
              control={form.control}
              name="isCompliant"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      Sharia-compliant?
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            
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

            <DialogFooter>
              <Button type="submit">{isEditing ? 'Save Changes' : 'Add Asset'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
