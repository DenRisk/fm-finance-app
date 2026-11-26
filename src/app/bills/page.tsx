'use client'

import React, {useMemo, useState} from 'react';
import Image from 'next/image'
import Heading from '@/components/common/Heading'
import Card from '@/components/common/Card'
import Icon from '@/components/common/Icon'
import SearchInput from '@/components/common/SearchInput'
import DropdownInput from '@/components/common/DropdownInput'
import {useData} from '../../util/DataContext'
import {Bill, billSummary, recurringBills, SortId, sortBy, sortOptions} from '../../util/finance'
import {asset} from '../../util/asset'
import {formatCurrency, ordinal} from '../../util/helper'

const statusText: Record<Bill['status'], string> = {paid: 'Paid', soon: 'Due soon', upcoming: 'Upcoming'};

const BillRow = ({bill}: { bill: Bill }) => (
    <li className='grid grid-cols-[1fr_auto] md:grid-cols-[1fr_140px_100px] gap-x-6 gap-y-2 items-center py-5'>
        <div className='flex items-center col-span-2 md:col-span-1 gap-x-4 min-w-0'>
            <Image src={asset(bill.avatar)} alt='' width={40} height={40} className='rounded-full shrink-0 w-8 h-8 md:w-10 md:h-10'/>
            <p className='text-4-bold truncate'>{bill.name}</p>
        </div>
        <div className={`flex gap-x-2 items-center text-5 ${bill.status === 'paid' ? 'text-primary-green' : 'text-grey-500'}`}>
            <span>Monthly – {ordinal(bill.dueDay)}</span>
            {bill.status === 'paid' && <Icon id='billPaid' pointer={false}/>}
            {bill.status === 'soon' && <Icon id='billDue' pointer={false}/>}
            <span className='sr-only'>({statusText[bill.status]})</span>
        </div>
        <p className={`text-4-bold text-right ${bill.status === 'soon' ? 'text-primary-red' : ''}`}>{formatCurrency(bill.amount, true)}</p>
    </li>
);

const BillsPage = () => {
    const {transactions} = useData();
    const bills = useMemo(() => recurringBills(transactions), [transactions]);
    const summary = billSummary(bills);
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<SortId>('latest');

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return sortBy(bills.filter(b => !needle || b.name.toLowerCase().includes(needle)), sort, {
            name: b => b.name,
            amount: b => b.amount,
            // "Latest" lists the bills by due day, earliest in the month first.
            time: b => -b.dueDay,
        });
    }, [bills, query, sort]);

    return (
        <section>
            <Heading text='Recurring Bills'/>
            <div className='flex flex-col xl:flex-row gap-6 items-start'>
                <div className='w-full xl:basis-1/3 flex flex-col md:flex-row xl:flex-col gap-6'>
                    <Card useFullWidth isHighlighted>
                        <Icon id='bills' pointer={false}/>
                        <div className='mt-8'>
                            <p className='text-4 mb-2'>Total Bills</p>
                            <p className='text-1'>{formatCurrency(summary.total, true)}</p>
                        </div>
                    </Card>
                    <Card useFullWidth>
                        <h2 className='text-3 mb-2'>Summary</h2>
                        <dl className='divide-y divide-grey-100'>
                            {[
                                {label: 'Paid Bills', ...summary.paid, highlight: false},
                                {label: 'Total Upcoming', ...summary.upcoming, highlight: false},
                                {label: 'Due Soon', ...summary.soon, highlight: true},
                            ].map(row => (
                                <div key={row.label} className='py-3 flex items-center justify-between'>
                                    <dt className={`text-5 ${row.highlight ? 'text-primary-red' : 'text-grey-500'}`}>{row.label}</dt>
                                    <dd className={`text-5-bold ${row.highlight ? 'text-primary-red' : 'text-grey-900'}`}>
                                        {row.count} ({formatCurrency(row.amount, true)})
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Card>
                </div>
                <div className='w-full xl:basis-2/3'>
                    <Card useFullWidth>
                        <div className='flex gap-x-6 justify-between items-center'>
                            <SearchInput placeholder='Search bills' value={query} onChange={setQuery}/>
                            <DropdownInput label='Sort by' iconId='sort' options={sortOptions} value={sort}
                                           onChange={id => setSort(id as SortId)}/>
                        </div>
                        <div className='hidden md:grid text-5 py-3 border-b border-solid border-grey-100 text-grey-500 grid-cols-[1fr_140px_100px] gap-6 mt-6'>
                            <div>Bill Title</div>
                            <div>Due Date</div>
                            <div className='text-right'>Amount</div>
                        </div>
                        {visible.length > 0 ? (
                            <ul className='divide-y divide-grey-100'>
                                {visible.map(bill => <BillRow key={bill.name} bill={bill}/>)}
                            </ul>
                        ) : (
                            <p className='text-4 text-grey-500 py-12 text-center'>No bills match your search.</p>
                        )}
                    </Card>
                </div>
            </div>
        </section>
    );
}

export default BillsPage;
