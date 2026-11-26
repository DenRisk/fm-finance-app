import React from 'react';
import {PageIds} from '../../../types/page'
import SubPageLink from '@/components/navigation/SubPageLink';
import BillAmount from '@/components/common/BillAmount'
import {useData} from '../../../util/DataContext'
import {billSummary, recurringBills} from '../../../util/finance'
import {formatCurrency} from '../../../util/helper'

const RecurringBillsOverview = () => {
    const {transactions} = useData()
    const summary = billSummary(recurringBills(transactions))

    return (
        <div className='flex flex-col gap-y-8'>
            <SubPageLink title='Recurring Bills' pageId={PageIds.BILLS}/>
            <div className='grid gap-3'>
                <BillAmount label='Paid Bills' amount={formatCurrency(summary.paid.amount, true)} color='#277C78'/>
                <BillAmount label='Total Upcoming' amount={formatCurrency(summary.upcoming.amount, true)} color='#F2CDAC'/>
                <BillAmount label='Due Soon' amount={formatCurrency(summary.soon.amount, true)} color='#82C9D7'/>
            </div>
        </div>
    );
};

export default RecurringBillsOverview;
