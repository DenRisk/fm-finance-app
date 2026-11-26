import React from 'react';
import CategoryTracker from '@/components/common/CategoryTracker'
import {BudgetDonut} from '@/components/common/Charts'
import {PageIds} from '../../../types/page'
import SubPageLink from '@/components/navigation/SubPageLink';
import {useData} from '../../../util/DataContext'
import {spentInCategory} from '../../../util/finance'
import {formatCurrency} from '../../../util/helper'

const BudgetsOverview = () => {
    const {budgets, transactions} = useData()
    const withSpent = budgets.map(b => ({...b, spent: spentInCategory(b.category, transactions)}));

    return (
        <div className='flex flex-col gap-y-5'>
            <SubPageLink title='Budgets' pageId={PageIds.BUDGETS}/>
            {withSpent.length === 0 ? (
                <p className='text-4 text-grey-500'>No budgets yet.</p>
            ) : (
                <div className='flex flex-col gap-8 md:flex-row md:items-center py-2'>
                    <div className='grow'>
                        <BudgetDonut budgets={withSpent}/>
                    </div>
                    <div className='grid grid-cols-2 gap-4 md:grid-cols-1 w-full md:w-fit'>
                        {withSpent.slice(0, 4).map(budget => (
                            <CategoryTracker key={budget.category} category={budget.category}
                                             value={formatCurrency(budget.maximum, true)} color={budget.theme}/>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default BudgetsOverview;
