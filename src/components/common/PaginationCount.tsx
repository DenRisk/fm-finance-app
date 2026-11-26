import React from 'react';

type PaginationCountProps = {
    pageCount: number;
    isActive: boolean;
    onClick: () => void;
}

const PaginationCount = ({pageCount, isActive, onClick}: PaginationCountProps) => {
    return (
        <button
            type='button'
            onClick={onClick}
            aria-current={isActive ? 'page' : undefined}
            aria-label={`Page ${pageCount}`}
            className={`w-10 h-10 border border-solid rounded-lg flex items-center justify-center text-4 ${isActive ? 'bg-grey-900 border-grey-900 text-white' : 'bg-white border-beige-500 text-grey-900 hover:bg-beige-500 hover:text-white'}`}>
            {pageCount}
        </button>
    );
};

export default PaginationCount;
