'use client'

import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import {fetchData} from './fetchData'
import {Budget, FinancialData, Pot} from '../types/data'
import RotateLoader from '@/components/spinner/RotateSpinner'

/** Budgets, pots and the balance change in the app; they are kept in the browser between visits. */
type Editable = Pick<FinancialData, 'balance' | 'budgets' | 'pots'>;

type FinanceContext = FinancialData & {
    saveBudget: (budget: Budget, previousCategory?: string) => void;
    deleteBudget: (category: string) => void;
    savePot: (pot: Omit<Pot, 'total'>, previousName?: string) => void;
    deletePot: (name: string) => void;
    /** Positive amount adds money to the pot, negative withdraws it. */
    movePotMoney: (name: string, amount: number) => void;
    resetData: () => void;
};

const STORAGE_KEY = 'finance-app-state-v1';

const DataContext = createContext<FinanceContext | undefined>(undefined);

const readStored = (): Editable | null => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Editable) : null;
    } catch {
        return null;
    }
};

export const DataProvider = ({children}: { children: React.ReactNode }) => {
    const {data, isLoading, isError} = useQuery<FinancialData>({
        queryKey: ['data'],
        queryFn: fetchData,
        staleTime: Infinity,
    });
    const [edits, setEdits] = useState<Editable | null>(null);

    useEffect(() => {
        if (data && !edits) setEdits(readStored() ?? {balance: data.balance, budgets: data.budgets, pots: data.pots});
    }, [data, edits]);

    useEffect(() => {
        if (!edits) return;
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(edits));
        } catch {
            // Storage can be unavailable (private mode); the app still works for this visit.
        }
    }, [edits]);

    const update = useCallback((change: (state: Editable) => Editable) => setEdits(state => (state ? change(state) : state)), []);

    const actions = useMemo(() => ({
        saveBudget: (budget: Budget, previousCategory?: string) => update(s => ({
            ...s,
            budgets: previousCategory
                ? s.budgets.map(b => (b.category === previousCategory ? budget : b))
                : [...s.budgets, budget],
        })),
        deleteBudget: (category: string) => update(s => ({...s, budgets: s.budgets.filter(b => b.category !== category)})),
        savePot: (pot: Omit<Pot, 'total'>, previousName?: string) => update(s => ({
            ...s,
            pots: previousName
                ? s.pots.map(p => (p.name === previousName ? {...p, ...pot} : p))
                : [...s.pots, {...pot, total: 0}],
        })),
        // Money left in a deleted pot goes back to the balance.
        deletePot: (name: string) => update(s => {
            const pot = s.pots.find(p => p.name === name);
            return {
                ...s,
                balance: {...s.balance, current: s.balance.current + (pot?.total ?? 0)},
                pots: s.pots.filter(p => p.name !== name),
            };
        }),
        movePotMoney: (name: string, amount: number) => update(s => ({
            ...s,
            balance: {...s.balance, current: +(s.balance.current - amount).toFixed(2)},
            pots: s.pots.map(p => (p.name === name ? {...p, total: +(p.total + amount).toFixed(2)} : p)),
        })),
        resetData: () => data && setEdits({balance: data.balance, budgets: data.budgets, pots: data.pots}),
    }), [update, data]);

    if (isError) return <p className='text-4 text-grey-500'>The data could not be loaded. Please reload the page.</p>;

    if (isLoading || !data || !edits) {
        return (
            <div className='flex h-full items-center justify-center p-8' role='status' aria-label='Loading data'>
                <RotateLoader/>
            </div>
        );
    }

    return (
        <DataContext.Provider value={{...data, ...edits, ...actions}}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) throw new Error('useData must be used inside DataProvider');
    return context;
};
