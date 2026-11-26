'use client'

import React, {useState} from 'react';
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import {AmountField, parseAmount, TextField, ThemeField} from '@/components/common/FormFields'
import {ProgressBar} from '@/components/common/Charts'
import {Pot} from '../../../types/data'
import {useData} from '../../../util/DataContext'
import {themes} from '../../../util/finance'
import {formatCurrency, percent} from '../../../util/helper'

export type PotDialogState =
    | { mode: 'closed' }
    | { mode: 'add' }
    | { mode: 'edit'; pot: Pot }
    | { mode: 'delete'; pot: Pot }
    | { mode: 'deposit'; pot: Pot }
    | { mode: 'withdraw'; pot: Pot };

const NAME_LIMIT = 30;

const PotForm = ({initial, onDone}: { initial?: Pot; onDone: () => void }) => {
    const {pots, savePot} = useData();
    const others = pots.filter(p => p.name !== initial?.name);
    const takenThemes = others.map(p => p.theme);

    const [name, setName] = useState(initial?.name ?? '');
    const [target, setTarget] = useState(initial ? String(initial.target) : '');
    const [theme, setTheme] = useState(initial?.theme ?? themes.find(t => !takenThemes.includes(t.color))?.color ?? themes[0].color);
    const [errors, setErrors] = useState<{ name?: string; target?: string }>({});

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const trimmed = name.trim();
        const amount = parseAmount(target);
        const next = {
            name: !trimmed ? 'Enter a name' : others.some(p => p.name.toLowerCase() === trimmed.toLowerCase()) ? 'A pot with this name already exists' : undefined,
            target: !(amount > 0) ? 'Enter an amount greater than 0' : undefined,
        };
        setErrors(next);
        if (next.name || next.target) return;
        savePot({name: trimmed, target: amount, theme}, initial?.name);
        onDone();
    };

    return (
        <form onSubmit={submit} noValidate className='flex flex-col gap-y-4'>
            <TextField label='Pot Name' value={name} maxLength={NAME_LIMIT} placeholder='e.g. Rainy Days'
                       onChange={value => {
                           setName(value);
                           setErrors(e => ({...e, name: undefined}));
                       }} error={errors.name}/>
            <AmountField label='Target' value={target} onChange={value => {
                setTarget(value);
                setErrors(e => ({...e, target: undefined}));
            }} error={errors.target}/>
            <ThemeField value={theme} onChange={setTheme} used={takenThemes}/>
            <div className='mt-1'>
                <Button type='button-primary' htmlType='submit' fullWidth>{initial ? 'Save Changes' : 'Add Pot'}</Button>
            </div>
        </form>
    );
};

const MoneyForm = ({pot, direction, onDone}: { pot: Pot; direction: 'deposit' | 'withdraw'; onDone: () => void }) => {
    const {balance, movePotMoney} = useData();
    const [value, setValue] = useState('');
    const [error, setError] = useState<string>();

    const amount = parseAmount(value);
    const valid = amount > 0;
    const limit = direction === 'deposit' ? balance.current : pot.total;
    const newTotal = valid ? pot.total + (direction === 'deposit' ? amount : -amount) : pot.total;

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!valid) return setError('Enter an amount greater than 0');
        if (amount > limit) {
            return setError(direction === 'deposit'
                ? `You only have ${formatCurrency(balance.current, true)} available`
                : `This pot only holds ${formatCurrency(pot.total, true)}`);
        }
        movePotMoney(pot.name, direction === 'deposit' ? amount : -amount);
        onDone();
    };

    return (
        <form onSubmit={submit} noValidate className='flex flex-col gap-y-5'>
            <div>
                <div className='flex justify-between items-center mb-4'>
                    <span className='text-4 text-grey-500'>New Amount</span>
                    <span className='text-1'>{formatCurrency(Math.max(0, newTotal), true)}</span>
                </div>
                <ProgressBar
                    value={pot.total}
                    max={pot.target}
                    color='var(--grey-900)'
                    label={`New amount of ${pot.name}`}
                    preview={valid ? {
                        value: Math.max(0, newTotal),
                        color: direction === 'deposit' ? 'var(--primary-green)' : 'var(--primary-red)',
                    } : undefined}
                />
                <div className='flex justify-between items-center mt-3 text-5'>
                    <span className={`text-5-bold ${!valid ? 'text-grey-500' : direction === 'deposit' ? 'text-primary-green' : 'text-primary-red'}`}>
                        {percent(Math.max(0, newTotal), pot.target).toFixed(2)}%
                    </span>
                    <span className='text-grey-500'>Target of {formatCurrency(pot.target)}</span>
                </div>
            </div>
            <AmountField label={direction === 'deposit' ? 'Amount to Add' : 'Amount to Withdraw'} value={value}
                         onChange={v => {
                             setValue(v);
                             setError(undefined);
                         }} error={error}/>
            <Button type='button-primary' htmlType='submit' fullWidth>
                {direction === 'deposit' ? 'Confirm Addition' : 'Confirm Withdrawal'}
            </Button>
        </form>
    );
};

const PotDialogs = ({state, onClose}: { state: PotDialogState; onClose: () => void }) => {
    const {deletePot} = useData();
    const potName = 'pot' in state ? state.pot.name : '';

    return (
        <>
            <Modal open={state.mode === 'add'} onClose={onClose} title='Add New Pot'
                   description='Create a pot to set savings targets. These can help keep you on track as you save for special purchases.'>
                {state.mode === 'add' && <PotForm onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'edit'} onClose={onClose} title='Edit Pot'
                   description='If your saving targets change, feel free to update your pots.'>
                {state.mode === 'edit' && <PotForm key={state.pot.name} initial={state.pot} onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'deposit'} onClose={onClose} title={`Add to ‘${potName}’`}
                   description='Move money from your current balance into this pot.'>
                {state.mode === 'deposit' && <MoneyForm pot={state.pot} direction='deposit' onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'withdraw'} onClose={onClose} title={`Withdraw from ‘${potName}’`}
                   description='Move money from this pot back into your current balance.'>
                {state.mode === 'withdraw' && <MoneyForm pot={state.pot} direction='withdraw' onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'delete'} onClose={onClose} title={`Delete ‘${potName}’?`}
                   description='Are you sure you want to delete this pot? Any money in it goes back to your current balance. This action cannot be reversed.'>
                {state.mode === 'delete' && (
                    <div className='flex flex-col gap-y-4'>
                        <Button type='button-destroy' fullWidth onClick={() => {
                            deletePot(state.pot.name);
                            onClose();
                        }}>
                            Yes, Confirm Deletion
                        </Button>
                        <Button type='button-transparent' fullWidth onClick={onClose}>No, Go Back</Button>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default PotDialogs;
