'use client'

import React, {useId} from 'react';
import {themes} from '../../util/finance'

const fieldClass =
    'w-full py-3 px-5 text-4 text-grey-900 bg-white border border-solid border-beige-500 rounded-lg hover:border-grey-500 focus:border-grey-900 outline-none';

type FieldShellProps = {
    label: string;
    hint?: string;
    error?: string;
    children: (ids: { input: string; describedBy?: string }) => React.ReactNode;
};

const FieldShell = ({label, hint, error, children}: FieldShellProps) => {
    const input = useId();
    const message = useId();
    return (
        <div className='flex flex-col gap-y-1'>
            <label htmlFor={input} className='text-5-bold text-grey-500'>{label}</label>
            {children({input, describedBy: hint || error ? message : undefined})}
            {(error || hint) && (
                <p id={message} className={`text-5 text-right ${error ? 'text-primary-red' : 'text-grey-500'}`}>{error ?? hint}</p>
            )}
        </div>
    );
};

type TextFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    maxLength?: number;
    error?: string;
    placeholder?: string;
};

export const TextField = ({label, value, onChange, maxLength, error, placeholder}: TextFieldProps) => (
    <FieldShell label={label} error={error} hint={maxLength ? `${maxLength - value.length} characters left` : undefined}>
        {({input, describedBy}) => (
            <input id={input} type='text' value={value} maxLength={maxLength} placeholder={placeholder}
                   aria-invalid={!!error} aria-describedby={describedBy}
                   onChange={event => onChange(event.target.value)} className={fieldClass}/>
        )}
    </FieldShell>
);

type AmountFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
};

export const AmountField = ({label, value, onChange, error}: AmountFieldProps) => (
    <FieldShell label={label} error={error}>
        {({input, describedBy}) => (
            <div className='relative'>
                <span className='absolute left-5 top-1/2 -translate-y-1/2 text-4 text-beige-500' aria-hidden='true'>$</span>
                <input id={input} type='text' inputMode='decimal' value={value} placeholder='e.g. 2000'
                       aria-invalid={!!error} aria-describedby={describedBy}
                       onChange={event => onChange(event.target.value.replace(/[^\d.]/g, ''))}
                       className={`${fieldClass} pl-10`}/>
            </div>
        )}
    </FieldShell>
);

type SelectFieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string; disabled?: boolean }[];
};

export const SelectField = ({label, value, onChange, options}: SelectFieldProps) => (
    <FieldShell label={label}>
        {({input}) => (
            <select id={input} value={value} onChange={event => onChange(event.target.value)} className={`${fieldClass} appearance-none bg-[length:12px] bg-no-repeat bg-[right_1.25rem_center]`}
                    style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 6'%3E%3Cpath fill='%23201F24' d='M11.3.6 6.3 5.6a.4.4 0 0 1-.6 0L.7.6A.4.4 0 0 1 1 0h10c.3 0 .5.4.3.6Z'/%3E%3C/svg%3E\")"}}>
                {options.map(option => (
                    <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
                ))}
            </select>
        )}
    </FieldShell>
);

type ThemeFieldProps = {
    value: string;
    onChange: (value: string) => void;
    /** Colours already taken by another budget or pot. */
    used: string[];
};

export const ThemeField = ({value, onChange, used}: ThemeFieldProps) => (
    <div className='flex flex-col gap-y-1'>
        <SelectField
            label='Theme'
            value={value}
            onChange={onChange}
            options={themes.map(theme => ({
                value: theme.color,
                label: used.includes(theme.color) ? `${theme.name} (already used)` : theme.name,
                disabled: used.includes(theme.color),
            }))}
        />
        <div className='flex items-center gap-x-2 text-5 text-grey-500'>
            <span className='w-4 h-4 rounded-full' style={{backgroundColor: value}} aria-hidden='true'/>
            <span>Selected colour</span>
        </div>
    </div>
);

/** Parses a money input; returns NaN for empty or invalid values. */
export const parseAmount = (value: string) => (value.trim() === '' ? NaN : Number(value));
