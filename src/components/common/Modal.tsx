'use client'

import React, {useEffect, useId, useRef} from 'react';

type ModalProps = {
    open: boolean;
    title: string;
    description?: string;
    onClose: () => void;
    children: React.ReactNode;
};

/** Native dialog: focus trap, Escape and the backdrop come from the browser. */
const Modal = ({open, title, description, onClose, children}: ModalProps) => {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            onClose={onClose}
            onClick={event => {
                if (event.target === ref.current) onClose();
            }}
            className='m-auto w-[calc(100%-2rem)] max-w-[560px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl bg-white p-6 md:p-8 text-grey-900 backdrop:bg-[rgba(0,0,0,0.5)]'>
            {open && (
                <>
                    <div className='flex items-center justify-between gap-4 mb-5'>
                        <h2 id={titleId} className='text-2 md:text-1'>{title}</h2>
                        <button type='button' onClick={onClose} aria-label='Close dialog'
                                className='w-8 h-8 shrink-0 rounded-full border-2 border-grey-500 text-grey-500 hover:text-grey-900 hover:border-grey-900 flex items-center justify-center'>
                            <svg width='12' height='12' viewBox='0 0 12 12' aria-hidden='true'>
                                <path d='M1 1l10 10M11 1L1 11' stroke='currentColor' strokeWidth='2' strokeLinecap='round'/>
                            </svg>
                        </button>
                    </div>
                    {description && <p id={descriptionId} className='text-4 text-grey-500 mb-5'>{description}</p>}
                    {children}
                </>
            )}
        </dialog>
    );
};

export default Modal;
