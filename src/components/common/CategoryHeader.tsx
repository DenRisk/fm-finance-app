'use client'

import React, {useCallback, useRef, useState} from 'react';
import Icon from '@/components/common/Icon'
import {useDismiss} from '../../util/useDismiss'

type CategoryHeaderProps = {
    color: string;
    category: string;
    /** "Budget" or "Pot", used in the menu labels. */
    kind: string;
    onEdit: () => void;
    onDelete: () => void;
}

const CategoryHeader = ({color, category, kind, onEdit, onDelete}: CategoryHeaderProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const close = useCallback(() => setIsOpen(false), []);
    useDismiss(ref, isOpen, close);

    const pick = (action: () => void) => () => {
        setIsOpen(false);
        action();
    };

    return (
        <div className='flex justify-between items-center gap-4'>
            <div className='flex gap-x-4 items-center min-w-0'>
                <span style={{backgroundColor: color}} className='rounded-full w-4 h-4 shrink-0' aria-hidden='true'/>
                <h2 className='text-2 truncate'>{category}</h2>
            </div>
            <div ref={ref} className='relative'>
                <button type='button' onClick={() => setIsOpen(open => !open)} aria-expanded={isOpen}
                        aria-label={`Options for ${category}`}
                        className='p-2 -m-2 text-grey-300 hover:text-grey-500'>
                    <Icon id='dots' pointer={true} useCurrentColor={true}/>
                </button>
                <ul className={`absolute z-20 top-8 right-0 rounded-lg bg-white shadow-dropdown px-5 divide-y divide-grey-100 text-nowrap ${isOpen ? 'block' : 'hidden'}`}>
                    <li>
                        <button type='button' onClick={pick(onEdit)} className='text-4 hover:text-grey-500 py-3 w-full text-left'>
                            Edit {kind}
                        </button>
                    </li>
                    <li>
                        <button type='button' onClick={pick(onDelete)} className='text-4 text-primary-red hover:text-hover-red py-3 w-full text-left'>
                            Delete {kind}
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default CategoryHeader;
