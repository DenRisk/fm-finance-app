'use client'

import React, {useCallback, useId, useRef, useState} from 'react';
import Icon, {IconIds} from '@/components/common/Icon'
import {useDismiss} from '../../util/useDismiss'

export type DropDownOption = {
    id: string
    label: string,
}

type DropdownInputProps = {
    options: DropDownOption[]
    iconId: IconIds
    value: string
    onChange: (id: string) => void
    label: string
}

const DropdownInput = ({options, iconId, value, onChange, label}: DropdownInputProps) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const ref = useRef<HTMLDivElement>(null);
    const listId = useId();
    const close = useCallback(() => setIsOpen(false), []);
    useDismiss(ref, isOpen, close);

    const selected = options.find(option => option.id === value) ?? options[0];

    const choose = (option: DropDownOption) => {
        onChange(option.id);
        setIsOpen(false);
    }

    return (
        <div ref={ref} className='relative flex gap-x-2 items-center shrink-0'>
            <span className='hidden md:inline text-4 text-grey-500 text-nowrap'>{label}</span>
            <button
                type='button'
                aria-haspopup='true'
                aria-expanded={isOpen}
                aria-controls={listId}
                aria-label={`${label}: ${selected.label}`}
                onClick={() => setIsOpen(open => !open)}
                className='flex items-center gap-x-4 md:py-3 md:px-5 text-4 md:border md:border-solid md:border-beige-500 rounded-lg hover:border-grey-500'>
                <span className='hidden md:block grow text-grey-900 text-nowrap'>{selected.label}</span>
                <span className={`hidden md:block transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    <Icon id='caretDown'/>
                </span>
                <span className='md:hidden'>
                    <Icon id={iconId} pointer={true}/>
                </span>
            </button>

            <ul
                id={listId}
                aria-label={label}
                className={`absolute z-20 top-full mt-4 right-0 md:left-auto min-w-full max-h-80 overflow-y-auto rounded-lg bg-white shadow-dropdown px-5 divide-y divide-grey-100 text-nowrap ${isOpen ? 'block' : 'hidden'}`}>
                {options.map(option => (
                    <li key={option.id}>
                        <button
                            type='button'
                            aria-pressed={selected.id === option.id}
                            className={`${selected.id === option.id ? 'text-4-bold' : 'text-4'} text-left hover:text-grey-500 py-3 w-full`}
                            onClick={() => choose(option)}>
                            {option.label}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DropdownInput;
