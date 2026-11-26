'use client'

import React, {useState} from 'react';
import Link from 'next/link'
import Heading from '@/components/common/Heading'
import Card from '@/components/common/Card'
import CategoryHeader from '@/components/common/CategoryHeader'
import CategoryTracker from '@/components/common/CategoryTracker'
import UserTransaction from '@/components/common/UserTransaction'
import Icon from '@/components/common/Icon'
import {BudgetDonut, ProgressBar} from '@/components/common/Charts'
import BudgetDialogs, {BudgetDialogState} from '@/components/pages/budgets/BudgetDialogs'
import {useData} from '../../util/DataContext'
import {latestInCategory, spentInCategory} from '../../util/finance'
import {formatCurrency} from '../../util/helper'
import {PageIds} from '../../types/page'

const BudgetsPage = () => {
    const {budgets, transactions} = useData();
    const [dialog, setDialog] = useState<BudgetDialogState>({mode: 'closed'});
    const withSpent = budgets.map(b => ({...b, spent: spentInCategory(b.category, transactions)}));

    return (
        <section>
            <Heading text='Budgets' addLabel='Add New Budget' onAdd={() => setDialog({mode: 'add'})}/>

            {withSpent.length === 0 ? (
                <Card useFullWidth>
                    <p className='text-4 text-grey-500'>No budgets yet. Add one to keep track of your spending.</p>
                </Card>
            ) : (
                <div className='grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] gap-6 items-start'>
                    <div className='xl:sticky xl:top-8'>
                        <Card useFullWidth>
                            <div className='flex flex-col md:flex-row xl:flex-col gap-8 md:items-center xl:items-stretch'>
                                <BudgetDonut budgets={withSpent}/>
                                <div className='grow'>
                                    <h2 className='text-2 mb-4'>Spending Summary</h2>
                                    <ul className='divide-y divide-grey-100'>
                                        {withSpent.map(b => (
                                            <li key={b.category} className='flex justify-between items-center py-4 gap-4'>
                                                <div className='flex gap-x-4 items-center self-stretch'>
                                                    <span style={{backgroundColor: b.theme}} className='w-1 h-full min-h-5 rounded-3xl' aria-hidden='true'/>
                                                    <span className='text-4 text-grey-500'>{b.category}</span>
                                                </div>
                                                <p className='text-nowrap'>
                                                    <span className='text-3 mr-2'>{formatCurrency(b.spent, true)}</span>
                                                    <span className='text-5 text-grey-500'>of {formatCurrency(b.maximum, true)}</span>
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    </div>

                    <div className='flex flex-col gap-y-6'>
                        {withSpent.map(b => {
                            const remaining = Math.max(0, b.maximum - b.spent);
                            const latest = latestInCategory(b.category, transactions);
                            return (
                                <Card key={b.category} useFullWidth>
                                    <CategoryHeader color={b.theme} category={b.category} kind='Budget'
                                                    onEdit={() => setDialog({mode: 'edit', budget: b})}
                                                    onDelete={() => setDialog({mode: 'delete', budget: b})}/>
                                    <p className='text-grey-500 text-4 mt-5 mb-4'>Maximum of {formatCurrency(b.maximum, true)}</p>
                                    <ProgressBar value={b.spent} max={b.maximum} color={b.theme} size='lg'
                                                 label={`${b.category}: ${formatCurrency(b.spent, true)} of ${formatCurrency(b.maximum, true)} spent`}/>
                                    <div className='grid grid-cols-2 my-4'>
                                        <CategoryTracker category='Spent' value={formatCurrency(b.spent, true)} color={b.theme}/>
                                        <CategoryTracker category='Remaining' value={formatCurrency(remaining, true)} color='#F8F4F0'/>
                                    </div>
                                    <div className='bg-beige-100 rounded-xl p-4 md:p-5'>
                                        <div className='mb-2 flex justify-between items-center'>
                                            <h3 className='text-3'>Latest Spending</h3>
                                            <Link href={`${PageIds.TRANSACTIONS}?category=${encodeURIComponent(b.category)}`}
                                                  className='flex items-center gap-x-3 text-4 text-grey-500 hover:text-grey-900'>
                                                See All <span className='sr-only'>{b.category} transactions</span>
                                                <Icon id='caretRight' pointer={true} useCurrentColor={true}/>
                                            </Link>
                                        </div>
                                        {latest.length > 0 ? (
                                            <ul className='divide-y divide-grey-300'>
                                                {latest.map(t => (
                                                    <UserTransaction key={`${t.name}-${t.date}`} mode='overview' transaction={t} compact/>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className='text-5 text-grey-500 py-3'>No transactions in this category yet.</p>
                                        )}
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            )}

            <BudgetDialogs state={dialog} onClose={() => setDialog({mode: 'closed'})}/>
        </section>
    );
}

export default BudgetsPage;
