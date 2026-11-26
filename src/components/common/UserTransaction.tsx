import React from 'react';
import Image from 'next/image'
import {Transaction} from '../../types/data'
import {asset} from '../../util/asset'
import {formatDate, formatSignedAmount} from '../../util/helper'

type UserTransactionProps = {
    mode: 'overview' | 'list';
    transaction: Transaction;
    /** Smaller rows inside the budget cards, where the avatar is hidden on phones. */
    compact?: boolean;
}

const Avatar = ({src, compact}: { src: string; compact?: boolean }) => (
    <Image
        src={asset(src)}
        alt=''
        width={40}
        height={40}
        className={`rounded-full shrink-0 w-8 h-8 md:w-10 md:h-10 ${compact ? 'hidden md:block' : ''}`}
    />
);

const UserTransaction = ({mode, transaction, compact}: UserTransactionProps) => {
    const amount = formatSignedAmount(transaction.amount);
    const amountColor = transaction.amount < 0 ? 'text-grey-900' : 'text-primary-green';
    const date = formatDate(transaction.date);

    if (mode === 'list') {
        return (
            <li className='flex items-center gap-x-4 py-4 md:grid md:grid-cols-[2.5fr_120px_120px_1fr] md:gap-6'>
                <div className='flex grow gap-x-4 items-center min-w-0'>
                    <Avatar src={transaction.avatar}/>
                    <div className='min-w-0'>
                        <p className='text-4-bold truncate'>{transaction.name}</p>
                        <p className='md:hidden text-5 text-grey-500'>{transaction.category}</p>
                    </div>
                </div>
                <p className='hidden md:block text-5 text-grey-500'>{transaction.category}</p>
                <p className='hidden md:block text-5 text-grey-500'>{date}</p>
                <div className='text-right shrink-0'>
                    <p className={`text-4-bold ${amountColor}`}>{amount}</p>
                    <p className='md:hidden text-5 text-grey-500 mt-1'>{date}</p>
                </div>
            </li>
        )
    }

    return (
        <li className={`flex items-center gap-x-4 w-full ${compact ? 'py-3' : 'py-4'}`}>
            <Avatar src={transaction.avatar} compact={compact}/>
            <p className={`${compact ? 'text-5-bold' : 'text-4-bold'} grow min-w-0 truncate`}>{transaction.name}</p>
            <div className='text-right shrink-0'>
                <p className={`${compact ? 'text-5-bold' : 'text-4-bold'} mb-1 ${amountColor}`}>{amount}</p>
                <p className='text-5 text-grey-500'>{date}</p>
            </div>
        </li>
    )
};

export default UserTransaction;
