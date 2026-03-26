"use client";

import { useState, useMemo, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useZakat } from "@/context/ZakatContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Archive,
  MoreVertical,
  Trash2,
  FileDown,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { generateZakatPDF } from "@/lib/pdf";
import { useToast } from "@/hooks/use-toast";
import type { CalculationSnapshot } from "@/lib/types";

export default function HistoryView() {
  const { history, restoreFromHistory, deleteFromHistory } = useZakat();
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const [selectedYear, setSelectedYear] = useState<string>("all");
  const [deleteCandidateId, setDeleteCandidateId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);


  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  };
  
  const getHijriDate = (date: Date) => {
      return new Intl.DateTimeFormat('en-US-u-ca-islamic', {day: 'numeric', month: 'long', year: 'numeric'}).format(date);
  }
  
  const getGregorianDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  const years = useMemo(() => {
    const yearSet = new Set(
      history.map((item) => new Date(item.date).getFullYear().toString())
    );
    return Array.from(yearSet).sort((a, b) => Number(b) - Number(a));
  }, [history]);

  const filteredHistory = useMemo(() => {
    if (selectedYear === "all") return history;
    return history.filter(
      (item) => new Date(item.date).getFullYear().toString() === selectedYear
    );
  }, [history, selectedYear]);

  const handleRestore = (id: string) => {
    restoreFromHistory(id);
    toast({
      title: "Calculation Restored",
      description: "The selected calculation has been loaded into your dashboard.",
    });
    router.push("/");
  };
  
  const handleDeleteConfirm = () => {
    if (deleteCandidateId) {
      deleteFromHistory(deleteCandidateId);
      toast({
        title: "Calculation Deleted",
        description: "The calculation has been removed from your history.",
      });
      setDeleteCandidateId(null);
    }
  };

  const handleDownload = (snapshot: CalculationSnapshot) => {
    setDownloadingId(snapshot.id);
    startTransition(async () => {
      await generateZakatPDF(snapshot.assets, snapshot.settings, snapshot.nisab, snapshot.totalZakatableAssets, snapshot.zakatDue);
      setDownloadingId(null);
    });
  }

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 text-center h-[70vh]">
        <div className="p-6 bg-muted/50 rounded-full">
            <Archive className="w-16 h-16 text-muted-foreground/70" />
        </div>
        <h2 className="text-3xl font-headline">No History Yet</h2>
        <p className="text-muted-foreground max-w-sm">
          Your saved Zakat calculations will appear here. Go to the calculator to save your first snapshot.
        </p>
        <Link href="/" passHref>
          <Button className="mt-4">Go to Calculator</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl py-12 px-4">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="font-headline text-4xl font-bold">Calculation History</h1>
        <div className="w-48">
            <Select onValueChange={setSelectedYear} value={selectedYear}>
                <SelectTrigger>
                    <SelectValue placeholder="Filter by year..." />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Years</SelectItem>
                    {years.map(year => (
                        <SelectItem key={year} value={year}>{year}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredHistory.map((snapshot) => (
            <Card key={snapshot.id} className="flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline text-xl">{getGregorianDate(new Date(snapshot.date))}</CardTitle>
                            <CardDescription>{getHijriDate(new Date(snapshot.date))}</CardDescription>
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleRestore(snapshot.id)}>
                                    <RotateCcw className="mr-2 h-4 w-4" /> Restore
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDownload(snapshot)} disabled={isPending}>
                                    {isPending && downloadingId === snapshot.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <FileDown className="mr-2 h-4 w-4" />}
                                     Download PDF
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={() => setDeleteCandidateId(snapshot.id)} className="text-destructive focus:text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-2">
                   <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Asset Count:</span>
                        <span className="font-medium">{snapshot.assets.length}</span>
                    </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Zakatable Assets:</span>
                        <span className="font-medium">{formatCurrency(snapshot.totalZakatableAssets)}</span>
                    </div>
                </CardContent>
                <CardFooter className="bg-primary/10 p-4 rounded-b-lg">
                    <div className="flex justify-between items-center w-full">
                        <span className="font-bold text-primary">Zakat Due</span>
                        <span className="text-lg font-bold text-primary">{formatCurrency(snapshot.zakatDue)}</span>
                    </div>
                </CardFooter>
            </Card>
        ))}
      </div>
      
       <AlertDialog open={!!deleteCandidateId} onOpenChange={(open) => !open && setDeleteCandidateId(null)}>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete this calculation snapshot. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel onClick={() => setDeleteCandidateId(null)}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </div>
  );
}
