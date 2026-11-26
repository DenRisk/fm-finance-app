import React from 'react';
import {Budget} from '../../types/data'
import {formatCurrency, percent} from '../../util/helper'

type ProgressBarProps = {
    value: number;
    max: number;
    color: string;
    label: string;
    /** Thin bar for pots, tall bar for budgets. */
    size?: 'sm' | 'lg';
    /** Lighter segment showing a pending change (pot add/withdraw preview). */
    preview?: { value: number; color: string };
};

export const ProgressBar = ({value, max, color, label, size = 'sm', preview}: ProgressBarProps) => {
    const base = percent(Math.min(value, preview ? preview.value : value), max);
    const extra = preview ? percent(Math.abs(preview.value - value), max) : 0;
    return (
        <div role='progressbar' aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}
             className={`w-full bg-beige-100 rounded-lg overflow-hidden flex ${size === 'lg' ? 'h-8 p-1' : 'h-2'}`}>
            <div className='h-full rounded-lg transition-[width] duration-300' style={{width: `${base}%`, backgroundColor: color}}/>
            {preview && extra > 0 && (
                <div className='h-full rounded-r-lg ml-0.5 transition-[width] duration-300' style={{width: `${extra}%`, backgroundColor: preview.color}}/>
            )}
        </div>
    );
};

type BudgetDonutProps = {
    budgets: (Budget & { spent: number })[];
};

/** Ring chart of the budget limits with total spent in the centre. */
export const BudgetDonut = ({budgets}: BudgetDonutProps) => {
    const limit = budgets.reduce((sum, b) => sum + b.maximum, 0);
    const spent = budgets.reduce((sum, b) => sum + b.spent, 0);
    let start = 0;
    const stops = budgets.map(b => {
        const end = start + (limit ? (b.maximum / limit) * 360 : 0);
        const stop = `${b.theme} ${start}deg ${end}deg`;
        start = end;
        return stop;
    });
    const ring = stops.length ? `conic-gradient(${stops.join(', ')})` : 'var(--beige-100)';

    return (
        <figure className='relative w-60 h-60 shrink-0 mx-auto' aria-label={`${formatCurrency(spent)} spent of a ${formatCurrency(limit)} limit`}>
            <div className='absolute inset-0 rounded-full' style={{background: ring}}/>
            <div className='absolute inset-[37px] rounded-full bg-[rgba(255,255,255,0.25)]'/>
            <div className='absolute inset-[50px] rounded-full bg-white flex flex-col items-center justify-center gap-y-2'>
                <span className='text-1'>{formatCurrency(spent)}</span>
                <span className='text-5 text-grey-500'>of {formatCurrency(limit)} limit</span>
            </div>
        </figure>
    );
};
