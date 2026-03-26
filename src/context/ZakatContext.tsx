"use client";

import { createContext, useContext, useState, useEffect, useMemo, useCallback, type ReactNode } from 'react';
import type { Asset, Settings } from '@/lib/types';
import { calculateNisab, calculateTotalZakatableAssets, calculateZakatDue } from '@/lib/zakat';

const ASSETS_STORAGE_KEY = 'taharah-assets';
const SETTINGS_STORAGE_KEY = 'taharah-settings';

const DEFAULT_SETTINGS: Settings = {
  fiqhSchool: 'Hanafi',
  goldPricePerGram: 75,
  silverPricePerGram: 1,
  useAdvancedRules: false,
  stockZakatMethod: 'fullValue', // Default for non-Hanafi. Hanafi always uses fullValue.
  exemptPersonalGold: true, // Default for Hanafi. Others typically don't exempt.
};

type ZakatContextType = {
  isInitialized: boolean;
  assets: Asset[];
  settings: Settings;
  nisab: number;
  totalZakatableAssets: number;
  zakatDue: number;
  addAsset: (asset: Omit<Asset, 'id'>) => void;
  updateAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
  getAssetById: (id: string) => Asset | undefined;
};

const ZakatContext = createContext<ZakatContextType | undefined>(undefined);

export function ZakatProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  useEffect(() => {
    try {
      const storedAssets = localStorage.getItem(ASSETS_STORAGE_KEY);
      const storedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (storedAssets) setAssets(JSON.parse(storedAssets));
      if (storedSettings) {
        // Merge stored settings with defaults to ensure new settings are present after an update
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(prev => ({...prev, ...parsedSettings}));
      }
    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      setAssets([]);
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(ASSETS_STORAGE_KEY, JSON.stringify(assets));
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      } catch (error) {
        console.error("Failed to save to localStorage", error);
      }
    }
  }, [assets, settings, isInitialized]);

  const addAsset = useCallback((assetData: Omit<Asset, 'id'>) => {
    const newAsset: Asset = { ...assetData, id: crypto.randomUUID() };
    setAssets(prev => [...prev, newAsset]);
  }, []);

  const updateAsset = useCallback((updatedAsset: Asset) => {
    setAssets(prev => prev.map(asset => asset.id === updatedAsset.id ? updatedAsset : asset));
  }, []);

  const removeAsset = useCallback((id: string) => {
    setAssets(prev => prev.filter(asset => asset.id !== id));
  }, []);

  const updateSettings = useCallback((newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }, []);

  const getAssetById = useCallback((id: string) => {
    return assets.find(asset => asset.id === id);
  }, [assets]);

  const nisab = useMemo(() => calculateNisab(settings), [settings]);
  const totalZakatableAssets = useMemo(() => calculateTotalZakatableAssets(assets, settings), [assets, settings]);
  const zakatDue = useMemo(() => calculateZakatDue(totalZakatableAssets, nisab), [totalZakatableAssets, nisab]);

  const value = useMemo(() => ({
    isInitialized,
    assets,
    settings,
    nisab,
    totalZakatableAssets,
    zakatDue,
    addAsset,
    updateAsset,
    removeAsset,
    updateSettings,
    getAssetById,
  }), [isInitialized, assets, settings, nisab, totalZakatableAssets, zakatDue, addAsset, updateAsset, removeAsset, updateSettings, getAssetById]);

  return <ZakatContext.Provider value={value}>{children}</ZakatContext.Provider>;
}

export function useZakat() {
  const context = useContext(ZakatContext);
  if (context === undefined) {
    throw new Error('useZakat must be used within a ZakatProvider');
  }
  return context;
}
