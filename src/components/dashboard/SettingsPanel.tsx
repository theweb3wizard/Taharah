"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings as SettingsIcon } from "lucide-react";
import { FIQH_SCHOOLS } from "@/lib/constants";
import { useZakat } from "@/context/ZakatContext";

export default function SettingsPanel() {
  const { settings, updateSettings } = useZakat();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <SettingsIcon className="h-6 w-6 text-primary" />
            Calculation Settings
        </CardTitle>
        <CardDescription>
          Customize the Zakat calculation to your preferences.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fiqh-school">Fiqh School</Label>
          <Select
            value={settings.fiqhSchool}
            onValueChange={(value) => updateSettings({ fiqhSchool: value as any })}
          >
            <SelectTrigger id="fiqh-school">
              <SelectValue placeholder="Select a school" />
            </SelectTrigger>
            <SelectContent>
              {FIQH_SCHOOLS.map((school) => (
                <SelectItem key={school} value={school}>
                  {school}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gold-price">Gold Price (per gram)</Label>
          <div className="flex items-center gap-2">
            <span>$</span>
            <Input
              id="gold-price"
              type="number"
              value={settings.goldPricePerGram}
              onChange={(e) => updateSettings({ goldPricePerGram: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="silver-price">Silver Price (per gram)</Label>
          <div className="flex items-center gap-2">
            <span>$</span>
            <Input
              id="silver-price"
              type="number"
              value={settings.silverPricePerGram}
              onChange={(e) => updateSettings({ silverPricePerGram: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
