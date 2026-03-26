"use client";

import { createContext, useContext, useState, useEffect, useMemo, useCallback, type ReactNode } from 'react';
import type { Asset, Settings, CalculationSnapshot } from '@/lib/types';
import { calculateNisab, calculateTotalZakatableAssets, calculateZakatDue } from '@/lib/zakat';

const ASSETS_STORAGE_KEY = 'taharah-assets';
const SETTINGS_STORAGE_KEY = 'taharah-settings';
const HISTORY_STORAGE_KEY = 'taharah-history';
const MAX_HISTORY_ENTRIES = 50;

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
  history: CalculationSnapshot[];
  addAsset: (asset: Omit<Asset, 'id'>) => void;
  updateAsset: (asset: Asset) => void;
  removeAsset: (id: string) => void;
  updateSettings: (newSettings: Partial<Settings>) => void;
  getAssetById: (id: string) => Asset | undefined;
  saveCalculationToHistory: () => void;
  restoreFromHistory: (id: string) => void;
  deleteFromHistory: (id: string) => void;
};

const ZakatContext = createContext<ZakatContextType | undefined>(undefined);

export function ZakatProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [history, setHistory] = useState<CalculationSnapshot[]>([]);

  useEffect(() => {
    try {
      const storedAssets = localStorage.getItem(ASSETS_STORAGE_KEY);
      const storedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
      const storedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);

      if (storedAssets) setAssets(JSON.parse(storedAssets));
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(prev => ({...prev, ...parsedSettings}));
      }
      if (storedHistory) setHistory(JSON.parse(storedHistory));

    } catch (error) {
      console.error("Failed to parse from localStorage", error);
      setAssets([]);
      setSettings(DEFAULT_SETTINGS);
      setHistory([]);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(ASSETS_STORAGE_KEY, JSON.stringify(assets));
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
      } catch (error) {
        console.error("Failed to save to localStorage", error);
      }
    }
  }, [assets, settings, history, isInitialized]);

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

  const saveCalculationToHistory = useCallback(() => {
    const snapshotNisab = calculateNisab(settings);
    const snapshotTotalZakatableAssets = calculateTotalZakatableAssets(assets, settings);
    const snapshotZakatDue = calculateZakatDue(snapshotTotalZakatableAssets, snapshotNisab);

    const newSnapshot: CalculationSnapshot = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      assets,
      settings,
      nisab: snapshotNisab,
      totalZakatableAssets: snapshotTotalZakatableAssets,
      zakatDue: snapshotZakatDue,
    };
    setHistory(prev => [newSnapshot, ...prev].slice(0, MAX_HISTORY_ENTRIES));
  }, [assets, settings]);

  const restoreFromHistory = useCallback((id: string) => {
    const snapshot = history.find(item => item.id === id);
    if (snapshot) {
      setAssets(snapshot.assets);
      setSettings(snapshot.settings);
    }
  }, [history]);
  
  const deleteFromHistory = useCallback((id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  }, []);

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
    history,
    addAsset,
    updateAsset,
    removeAsset,
    updateSettings,
    getAssetById,
    saveCalculationToHistory,
    restoreFromHistory,
    deleteFromHistory,
  }), [isInitialized, assets, settings, nisab, totalZakatableAssets, zakatDue, history, addAsset, updateAsset, removeAsset, updateSettings, getAssetById, saveCalculationToHistory, restoreFromHistory, deleteFromHistory]);

  return <ZakatContext.Provider value={value}>{children}</ZakatContext.Provider>;
}

export function useZakat() {
  const context = useContext(ZakatContext);
  if (context === undefined) {
    throw new Error('useZakat must be used within a ZakatProvider');
  }
  return context;
}
