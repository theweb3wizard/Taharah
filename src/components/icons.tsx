import React from 'react';
import {
  Bitcoin,
  CircleDollarSign,
  Coins,
  FileText, // For Sukuk
  Gem,
  GanttChart,
  Home,
  Landmark,
} from "lucide-react";
import type { AssetCategory } from "@/lib/types";

export const categoryIconMap: Record<AssetCategory, React.ReactElement> = {
  cash: <Landmark />,
  gold: <Gem />,
  silver: <Coins />,
  stocks: <GanttChart />,
  crypto: <Bitcoin />,
  retirement: <Home />,
  sukuk: <FileText />,
  other: <CircleDollarSign />,
};
