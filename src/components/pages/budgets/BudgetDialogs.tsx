'use client'

import React, {useState} from 'react';
import Modal from '@/components/common/Modal'
import Button from '@/components/common/Button'
import {AmountField, parseAmount, SelectField, ThemeField} from '@/components/common/FormFields'
import {Budget} from '../../../types/data'
import {useData} from '../../../util/DataContext'
import {categories, themes} from '../../../util/finance'

export type BudgetDialogState =
    | { mode: 'closed' }
    | { mode: 'add' }
    | { mode: 'edit'; budget: Budget }
    | { mode: 'delete'; budget: Budget };

type BudgetFormProps = {
    initial?: Budget;
    onDone: () => void;
};

const BudgetForm = ({initial, onDone}: BudgetFormProps) => {
    const {budgets, transactions, saveBudget} = useData();
    const others = budgets.filter(b => b.category !== initial?.category);
    const takenCategories = others.map(b => b.category);
    const takenThemes = others.map(b => b.theme);
    const freeCategories = categories(transactions).filter(c => !takenCategories.includes(c));

    const [category, setCategory] = useState(initial?.category ?? freeCategories[0] ?? '');
    const [maximum, setMaximum] = useState(initial ? String(initial.maximum) : '');
    const [theme, setTheme] = useState(initial?.theme ?? themes.find(t => !takenThemes.includes(t.color))?.color ?? themes[0].color);
    const [error, setError] = useState<string>();

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const amount = parseAmount(maximum);
        if (!(amount > 0)) {
            setError('Enter an amount greater than 0');
            return;
        }
        saveBudget({category, maximum: amount, theme}, initial?.category);
        onDone();
    };

    return (
        <form onSubmit={submit} noValidate className='flex flex-col gap-y-4'>
            <SelectField
                label='Budget Category'
                value={category}
                onChange={setCategory}
                options={categories(transactions).map(c => ({
                    value: c,
                    label: takenCategories.includes(c) ? `${c} (already used)` : c,
                    disabled: takenCategories.includes(c),
                }))}
            />
            <AmountField label='Maximum Spend' value={maximum} onChange={value => {
                setMaximum(value);
                setError(undefined);
            }} error={error}/>
            <ThemeField value={theme} onChange={setTheme} used={takenThemes}/>
            <div className='mt-1'>
                <Button type='button-primary' htmlType='submit' fullWidth disabled={!category}>
                    {initial ? 'Save Changes' : 'Add Budget'}
                </Button>
            </div>
        </form>
    );
};

type BudgetDialogsProps = {
    state: BudgetDialogState;
    onClose: () => void;
};

const BudgetDialogs = ({state, onClose}: BudgetDialogsProps) => {
    const {deleteBudget} = useData();

    return (
        <>
            <Modal open={state.mode === 'add'} onClose={onClose} title='Add New Budget'
                   description='Choose a category to set a spending budget. These categories can help you monitor spending.'>
                {state.mode === 'add' && <BudgetForm onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'edit'} onClose={onClose} title='Edit Budget'
                   description='As your budgets change, feel free to update your spending limits.'>
                {state.mode === 'edit' && <BudgetForm key={state.budget.category} initial={state.budget} onDone={onClose}/>}
            </Modal>
            <Modal open={state.mode === 'delete'} onClose={onClose}
                   title={state.mode === 'delete' ? `Delete ‘${state.budget.category}’?` : 'Delete budget'}
                   description='Are you sure you want to delete this budget? This action cannot be reversed, and all the data inside it will be removed forever.'>
                {state.mode === 'delete' && (
                    <div className='flex flex-col gap-y-4'>
                        <Button type='button-destroy' fullWidth onClick={() => {
                            deleteBudget(state.budget.category);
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

export default BudgetDialogs;
