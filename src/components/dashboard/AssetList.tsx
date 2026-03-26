"use client";

import { useState } from "react";
import Link from "next/link";
import { useZakat } from "@/context/ZakatContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Bitcoin,
  CircleDollarSign,
  Coins,
  Edit,
  Gem,
  GanttChart,
  Home,
  Info,
  Landmark,
  MoreHorizontal,
  PlusCircle,
  Trash2,
} from "lucide-react";
import AssetForm from "./AssetForm";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { AssetCategory } from "@/lib/types";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { getComplianceInfo } from "@/lib/compliance";
import { getZakatableValue, getAppliedRuleDescription } from "@/lib/zakat";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const categoryIcons: Record<AssetCategory, React.ReactNode> = {
  cash: <Landmark className="h-5 w-5 text-muted-foreground" />,
  gold: <Gem className="h-5 w-5 text-muted-foreground" />,
  silver: <Coins className="h-5 w-5 text-muted-foreground" />,
  stocks: <GanttChart className="h-5 w-5 text-muted-foreground" />,
  crypto: <Bitcoin className="h-5 w-5 text-muted-foreground" />,
  retirement: <Home className="h-5 w-5 text-muted-foreground" />,
  other: <CircleDollarSign className="h-5 w-5 text-muted-foreground" />,
};

export default function AssetList() {
  const { assets, removeAsset, settings } = useZakat();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAssetId, setEditingAssetId] = useState<string | null>(null);

  const handleAddNew = () => {
    setEditingAssetId(null);
    setIsFormOpen(true);
  };

  const handleEdit = (id: string) => {
    setEditingAssetId(id);
    setIsFormOpen(true);
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  return (
    <>
      <TooltipProvider delayDuration={0}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-headline">Your Assets</CardTitle>
              <CardDescription>
                Manage your zakatable assets portfolio.
              </CardDescription>
            </div>
            <Button onClick={handleAddNew}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Asset
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px] hidden md:table-cell"></TableHead>
                  <TableHead>Asset Name</TableHead>
                  <TableHead className="text-right">Total Value</TableHead>
                  <TableHead className="text-right">Zakatable Value</TableHead>
                  <TableHead className="w-[50px] text-center">Warning</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <AnimatePresence>
                  {assets.length > 0 ? (
                    assets.map((asset, index) => {
                      const complianceInfo = getComplianceInfo(asset.category, asset.isCompliant);
                      const zakatableValue = getZakatableValue(asset, settings);
                      const ruleDescription = getAppliedRuleDescription(asset, settings);
                      const isValueDifferent = asset.value.toFixed(2) !== zakatableValue.toFixed(2);

                      return (
                        <motion.tr
                          key={asset.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0, transition: { delay: index * 0.05, duration: 0.3 } }}
                          exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
                        >
                          <TableCell className="hidden md:table-cell">
                            {categoryIcons[asset.category]}
                          </TableCell>
                          <TableCell className="font-medium">{asset.name}</TableCell>
                          <TableCell className="text-right">{formatCurrency(asset.value)}</TableCell>
                          <TableCell className="text-right font-medium">
                            <Tooltip>
                                <TooltipTrigger asChild>
                                  <span className={cn(
                                    "inline-flex items-center justify-end gap-1",
                                    isValueDifferent && 'text-primary'
                                    )}>
                                    {formatCurrency(zakatableValue)}
                                    {settings.useAdvancedRules && isValueDifferent && <Info className="h-3 w-3 cursor-help" />}
                                  </span>
                                </TooltipTrigger>
                                {ruleDescription && settings.useAdvancedRules && (
                                  <TooltipContent className="max-w-xs">
                                    <p className="font-bold pb-1">Rule Applied:</p>
                                    <p>{ruleDescription}</p>
                                  </TooltipContent>
                                )}
                              </Tooltip>
                          </TableCell>
                          <TableCell className="text-center">
                            {complianceInfo && (
                              <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="cursor-help">
                                      <AlertTriangle
                                        className={cn(
                                          "h-5 w-5 inline-block",
                                          complianceInfo.severity === "error"
                                            ? "text-destructive"
                                            : "text-warning"
                                        )}
                                      />
                                    </span>
                                  </TooltipTrigger>
                                  <TooltipContent className="max-w-sm">
                                    <p className="mb-2">{complianceInfo.long}</p>
                                    <Link href="/methodology#asset-rulings" className="text-sm text-primary hover:underline">
                                        Learn more in our Methodology guide.
                                    </Link>
                                  </TooltipContent>
                                </Tooltip>
                            )}
                          </TableCell>
                          <TableCell>
                            <AlertDialog>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <span className="sr-only">Open menu</span>
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => handleEdit(asset.id)}>
                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                  </DropdownMenuItem>
                                  <AlertDialogTrigger asChild>
                                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                                      <Trash2 className="mr-2 h-4 w-4" /> Delete
                                    </DropdownMenuItem>
                                  </AlertDialogTrigger>
                                </DropdownMenuContent>
                              </DropdownMenu>
                              <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete your asset
                                      and remove its data from your calculations.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => removeAsset(asset.id)}
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                          </TableCell>
                        </motion.tr>
                      );
                    })
                  ) : (
                    <motion.tr
                      key="empty-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { delay: 0.2 } }}
                    >
                      <TableCell colSpan={6} className="h-64">
                         <div className="flex flex-col items-center justify-center gap-4 text-center h-full">
                            <div className="p-4 bg-muted/50 rounded-full">
                                <Coins className="w-12 h-12 text-muted-foreground/70" />
                            </div>
                            <h3 className="text-xl font-headline">Your portfolio is empty</h3>
                            <p className="text-muted-foreground max-w-xs">Add your first cash, stock, or crypto asset to start calculating your Zakat.</p>
                            <Button onClick={handleAddNew} className="mt-2">
                                <PlusCircle className="mr-2 h-4 w-4" /> Add First Asset
                            </Button>
                        </div>
                      </TableCell>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TooltipProvider>
      <AssetForm isOpen={isFormOpen} onOpenChange={setIsFormOpen} assetId={editingAssetId} />
    </>
  );
}
