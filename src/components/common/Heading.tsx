'use client'

import Button from '@/components/common/Button'

type HeadingProps = {
    text: string;
    addLabel?: string;
    onAdd?: () => void;
};

export default function Heading({text, addLabel, onAdd}: HeadingProps) {
    return (
        <header className='w-full min-h-14 flex justify-between items-center mb-8'>
            <h1 className='text-1'>{text}</h1>
            {
                addLabel && onAdd && (
                    <Button type={'button-primary'} onClick={onAdd}>
                        <span aria-hidden='true'>+</span>
                        <span>{addLabel}</span>
                    </Button>
                )
            }
        </header>
    );
}
