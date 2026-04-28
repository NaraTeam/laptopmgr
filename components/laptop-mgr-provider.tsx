'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { LaptopMgrState, Laptop, Unit, Sale, Withdrawal, Balances, Allocation, Account } from '@/lib/types';
import { ALLOCATION_RULES } from '@/lib/constants';

interface LaptopMgrContextType extends LaptopMgrState {
  addLaptop: (laptop: Omit<Laptop, 'id'>) => void;
  updateLaptop: (id: string, laptop: Partial<Laptop>) => void;
  addUnit: (unit: Omit<Unit, 'id' | 'status' | 'upgrades'>) => void;
  updateUnit: (id: string, unit: Partial<Unit>) => void;
  processSale: (sale: Omit<Sale, 'id' | 'alokasi'>) => void;
  processWithdrawal: (withdrawal: Omit<Withdrawal, 'id'>) => void;
  addUpgrade: (unitId: string, upgrade: { tgl: string; jenis: string; biaya: number }) => void;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
  currentUser: Account | null;
}

const DB_KEY = 'lm_data_v4';

const DEFAULT_STATE: LaptopMgrState = {
  laptops: [],
  units: [],
  sales: [],
  withdrawals: [],
  balances: {
    danaRestock: 0,
    tabunganKas: 0,
    gaji: 0,
    operasional: 0,
  },
  accounts: [
    { username: 'admin', pass: 'YWRtaW4xMjM=', role: 'admin', name: 'Administrator' }, // admin123
    { username: 'karyawan1', pass: 'a2FyMTIz', role: 'karyawan', name: 'Karyawan Satu' }, // kar123
  ],
};

const LaptopMgrContext = createContext<LaptopMgrContextType | undefined>(undefined);

export function LaptopMgrProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<LaptopMgrState>(DEFAULT_STATE);
  const [currentUser, setCurrentUser] = useState<Account | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(DB_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load state', e);
      }
    }
    
    const session = localStorage.getItem('lm_session');
    if (session) {
      try {
        const { user, exp } = JSON.parse(session);
        if (exp > Date.now()) {
          setCurrentUser(user);
        } else {
          localStorage.removeItem('lm_session');
        }
      } catch (e) {
        console.error('Failed to load session', e);
      }
    }
    
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem(DB_KEY, JSON.stringify(state));
    }
  }, [state, isInitialized]);

  const addLaptop = (laptop: Omit<Laptop, 'id'>) => {
    const newLaptop = { ...laptop, id: crypto.randomUUID() };
    setState(s => ({ ...s, laptops: [...s.laptops, newLaptop] }));
  };

  const updateLaptop = (id: string, laptop: Partial<Laptop>) => {
    setState(s => ({
      ...s,
      laptops: s.laptops.map(l => l.id === id ? { ...l, ...laptop } : l)
    }));
  };

  const addUnit = (unit: Omit<Unit, 'id' | 'status' | 'upgrades'>) => {
    const newUnit: Unit = {
      ...unit,
      id: crypto.randomUUID(),
      status: 'tersedia',
      upgrades: []
    };
    setState(s => ({ ...s, units: [...s.units, newUnit] }));
  };

  const updateUnit = (id: string, unit: Partial<Unit>) => {
    setState(s => ({
      ...s,
      units: s.units.map(u => u.id === id ? { ...u, ...unit } : u)
    }));
  };

  const addUpgrade = (unitId: string, upgrade: { tgl: string; jenis: string; biaya: number }) => {
    setState(s => {
      const unit = s.units.find(u => u.id === unitId);
      if (!unit) return s;

      const newUpgrade = { ...upgrade, id: crypto.randomUUID() };
      const updatedUnits = s.units.map(u => 
        u.id === unitId 
          ? { ...u, hargaModal: u.hargaModal + upgrade.biaya, upgrades: [...u.upgrades, newUpgrade] }
          : u
      );

      // Deduct from danaRestock
      return {
        ...s,
        units: updatedUnits,
        balances: {
          ...s.balances,
          danaRestock: s.balances.danaRestock - upgrade.biaya
        }
      };
    });
  };

  const processSale = (saleData: Omit<Sale, 'id' | 'alokasi'>) => {
    setState(s => {
      const unit = s.units.find(u => u.id === saleData.unitId);
      if (!unit) return s;

      const modalUnit = unit.hargaModal;
      const profit = saleData.hargaJual - modalUnit;
      
      const alokasi: Allocation = {
        modalUnit,
        profit,
        restock: modalUnit + (profit * ALLOCATION_RULES.restockFromProfit),
        kas: profit * ALLOCATION_RULES.tabunganKasFromProfit,
        gaji: profit * ALLOCATION_RULES.gajiFromProfit,
        operasional: profit * ALLOCATION_RULES.operasionalFromProfit,
      };

      const newSale: Sale = { ...saleData, id: crypto.randomUUID(), alokasi };

      return {
        ...s,
        sales: [...s.sales, newSale],
        units: s.units.map(u => u.id === saleData.unitId ? { ...u, status: 'terjual' } : u),
        balances: {
          danaRestock: s.balances.danaRestock + alokasi.restock,
          tabunganKas: s.balances.tabunganKas + alokasi.kas,
          gaji: s.balances.gaji + alokasi.gaji,
          operasional: s.balances.operasional + alokasi.operasional,
        }
      };
    });
  };

  const processWithdrawal = (withdrawData: Omit<Withdrawal, 'id'>) => {
    const newWithdrawal = { ...withdrawData, id: crypto.randomUUID() };
    setState(s => ({
      ...s,
      withdrawals: [...s.withdrawals, newWithdrawal],
      balances: {
        ...s.balances,
        [withdrawData.pos]: s.balances[withdrawData.pos] - withdrawData.amount
      }
    }));
  };

  const login = (username: string, pass: string) => {
    const acc = state.accounts.find(a => a.username === username && a.pass === btoa(pass));
    if (acc) {
      const user = { username: acc.username, role: acc.role, name: acc.name };
      setCurrentUser(acc);
      localStorage.setItem('lm_session', JSON.stringify({
        user: acc,
        exp: Date.now() + 8 * 3600 * 1000
      }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('lm_session');
  };

  return (
    <LaptopMgrContext.Provider value={{
      ...state,
      addLaptop,
      updateLaptop,
      addUnit,
      updateUnit,
      processSale,
      processWithdrawal,
      addUpgrade,
      login,
      logout,
      currentUser
    }}>
      {children}
    </LaptopMgrContext.Provider>
  );
}

export function useLaptopMgr() {
  const context = useContext(LaptopMgrContext);
  if (context === undefined) {
    throw new Error('useLaptopMgr must be used within a LaptopMgrProvider');
  }
  return context;
}
