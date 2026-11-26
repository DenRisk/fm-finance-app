import React from 'react';
import PaginationDirection from '@/components/common/PaginationDirection'
import PaginationCount from '@/components/common/PaginationCount'

type PaginationProps = {
    page: number;
    pageCount: number;
    onChange: (page: number) => void;
}

/** Page numbers to show: all of them when few, otherwise first, last and the neighbours of the current page. */
const visiblePages = (page: number, pageCount: number): (number | 'gap')[] => {
    if (pageCount <= 5) return Array.from({length: pageCount}, (_, i) => i + 1);
    const pages = new Set([1, pageCount, page - 1, page, page + 1].filter(p => p >= 1 && p <= pageCount));
    const sorted = [...pages].sort((a, b) => a - b);
    return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1] > 1 ? ['gap' as const, p] : [p]));
};

const Pagination = ({page, pageCount, onChange}: PaginationProps) => {
    if (pageCount <= 1) return null;

    return (
        <nav aria-label='Pagination' className='flex justify-between items-center gap-x-2'>
            <PaginationDirection type='prev' disabled={page === 1} onClick={() => onChange(page - 1)}/>
            <ul className='flex gap-x-2 items-center'>
                {visiblePages(page, pageCount).map((p, i) => (
                    <li key={`${p}-${i}`}>
                        {p === 'gap'
                            ? <span className='px-2 text-grey-500'>…</span>
                            : <PaginationCount pageCount={p} isActive={p === page} onClick={() => onChange(p)}/>}
                    </li>
                ))}
            </ul>
            <PaginationDirection type='next' disabled={page === pageCount} onClick={() => onChange(page + 1)}/>
        </nav>
    );
};

export default Pagination;
