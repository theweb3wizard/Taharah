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
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function SettingsPanel() {
  const { settings, updateSettings } = useZakat();

  const handleAdvancedToggle = (checked: boolean) => {
    updateSettings({ useAdvancedRules: checked });
  };

  const handleStockMethodChange = (value: string) => {
    updateSettings({ stockZakatMethod: value as any });
  };

  const handlePersonalGoldToggle = (checked: boolean) => {
    updateSettings({ exemptPersonalGold: checked });
  };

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
              onChange={(e) =>
                updateSettings({ goldPricePerGram: parseFloat(e.target.value) || 0 })
              }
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
              onChange={(e) =>
                updateSettings({ silverPricePerGram: parseFloat(e.target.value) || 0 })
              }
            />
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="advanced-rules" className="text-base">
              Use Advanced Fiqh Rules
            </Label>
            <p className="text-sm text-muted-foreground">
              Enable school-specific Zakat calculations.
            </p>
          </div>
          <Switch
            id="advanced-rules"
            checked={settings.useAdvancedRules}
            onCheckedChange={handleAdvancedToggle}
          />
        </div>

        {settings.useAdvancedRules && (
          <div className="space-y-4 pt-4 border-t">
            <h4 className="text-sm font-medium text-muted-foreground">
              Advanced Settings
            </h4>

            {settings.fiqhSchool === 'Hanafi' && (
              <div className="flex items-center justify-between">
                <Label htmlFor="exempt-personal-gold">
                  Exempt Personal Gold/Silver
                </Label>
                <Switch
                  id="exempt-personal-gold"
                  checked={settings.exemptPersonalGold}
                  onCheckedChange={handlePersonalGoldToggle}
                />
              </div>
            )}

            {settings.fiqhSchool !== 'Hanafi' && (
              <div className="space-y-2">
                <Label htmlFor="stock-method">Stocks/Crypto Zakat Method</Label>
                <Select
                  value={settings.stockZakatMethod}
                  onValueChange={handleStockMethodChange}
                >
                  <SelectTrigger id="stock-method">
                    <SelectValue placeholder="Select a method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fullValue">Full Market Value</SelectItem>
                    <SelectItem value="liquidAssets">
                      25% of Liquid Assets
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Choose full value (for trading) or 25% (for growth, a modern
                  view).
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
