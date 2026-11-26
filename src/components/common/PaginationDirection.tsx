import React from 'react';
import Icon from '@/components/common/Icon'

type PaginationDirectionProps = {
    type: 'prev' | 'next';
    disabled: boolean;
    onClick: () => void;
}

const PaginationDirection = ({type, disabled, onClick}: PaginationDirectionProps) => {
    return (
        <button
            type='button'
            disabled={disabled}
            onClick={onClick}
            aria-label={type === 'prev' ? 'Previous page' : 'Next page'}
            className='h-10 px-4 bg-white text-grey-900 rounded-lg border border-solid border-beige-500 hover:bg-beige-500 hover:text-white flex items-center gap-x-4 disabled:opacity-40 disabled:pointer-events-none'>
            {type === 'prev' && <Icon id='caretLeft' pointer={true} useCurrentColor={true}/>}
            <span className='hidden md:inline'>{type === 'prev' ? 'Prev' : 'Next'}</span>
            {type === 'next' && <Icon id='caretRight' pointer={true} useCurrentColor={true}/>}
        </button>
    );
};

export default PaginationDirection;
