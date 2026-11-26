'use client'

import React, {useEffect, useMemo, useState} from 'react';
import Card from '@/components/common/Card'
import SearchInput from '@/components/common/SearchInput'
import DropdownInput from '@/components/common/DropdownInput'
import Pagination from '@/components/common/Pagination'
import UserTransaction from '@/components/common/UserTransaction'
import {useData} from '../../../util/DataContext'
import {categories, SortId, sortBy, sortOptions} from '../../../util/finance'

const PAGE_SIZE = 10;
const ALL = 'all';

const TransactionTable = () => {
    const {transactions} = useData();
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<SortId>('latest');
    const [category, setCategory] = useState(ALL);
    const [page, setPage] = useState(1);

    // "See All" on a budget links here with ?category=…
    useEffect(() => {
        const fromUrl = new URLSearchParams(window.location.search).get('category');
        if (fromUrl) setCategory(fromUrl);
    }, []);

    const categoryOptions = useMemo(
        () => [{id: ALL, label: 'All Transactions'}, ...categories(transactions).map(c => ({id: c, label: c}))],
        [transactions],
    );

    const filtered = useMemo(() => {
        const needle = query.trim().toLowerCase();
        const matching = transactions.filter(t =>
            (category === ALL || t.category === category) && (!needle || t.name.toLowerCase().includes(needle)));
        return sortBy(matching, sort, {
            name: t => t.name,
            amount: t => t.amount,
            time: t => new Date(t.date).getTime(),
        });
    }, [transactions, query, sort, category]);

    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    const resetPage = <T, >(set: (value: T) => void) => (value: T) => {
        set(value);
        setPage(1);
    };

    return (
        <Card useFullWidth>
            <div className='flex gap-x-6 items-center justify-between'>
                <SearchInput placeholder='Search transaction' value={query} onChange={resetPage(setQuery)}/>
                <div className='flex gap-x-6 items-center'>
                    <DropdownInput label='Sort by' iconId='sort' options={sortOptions} value={sort}
                                   onChange={resetPage(id => setSort(id as SortId))}/>
                    <DropdownInput label='Category' iconId='categoriesFilter' options={categoryOptions} value={category}
                                   onChange={resetPage(setCategory)}/>
                </div>
            </div>

            <div
                className='hidden md:grid text-5 py-3 border-b border-solid border-grey-100 text-grey-500 grid-cols-[2.5fr_120px_120px_1fr] gap-6 mt-6'>
                <div>Recipient / Sender</div>
                <div>Category</div>
                <div>Transaction Date</div>
                <div className='text-right'>Amount</div>
            </div>

            <p className='sr-only' aria-live='polite'>{filtered.length} transactions found</p>

            {visible.length > 0 ? (
                <ul className='my-2 md:my-6 divide-y divide-grey-100'>
                    {visible.map(t => (
                        <UserTransaction key={`${t.name}-${t.date}`} mode='list' transaction={t}/>
                    ))}
                </ul>
            ) : (
                <p className='text-4 text-grey-500 py-12 text-center'>No transactions match your search.</p>
            )}

            <div className='mt-6 md:mt-10'>
                <Pagination page={currentPage} pageCount={pageCount} onChange={setPage}/>
            </div>
        </Card>
    );
};

export default TransactionTable;
