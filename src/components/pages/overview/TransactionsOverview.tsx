import React from 'react';
import SubPageLink from '@/components/navigation/SubPageLink'
import {PageIds} from '../../../types/page'
import {useData} from '../../../util/DataContext'
import UserTransaction from '@/components/common/UserTransaction'

const TransactionsOverview = () => {
    const {transactions} = useData()
    const latest = [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)

    return (
        <div className='flex flex-col gap-y-5'>
            <SubPageLink title='Transactions' pageId={PageIds.TRANSACTIONS} linkLabel='View All'/>
            <ul className='divide-y divide-grey-100'>
                {latest.map(t => (
                    <UserTransaction key={`${t.name}-${t.date}`} mode='overview' transaction={t}/>
                ))}
            </ul>
        </div>
    );
};

export default TransactionsOverview;
