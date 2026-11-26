'use client'

import React, {useState} from 'react';
import Heading from '@/components/common/Heading'
import Card from '@/components/common/Card'
import Button from '@/components/common/Button'
import CategoryHeader from '@/components/common/CategoryHeader'
import {ProgressBar} from '@/components/common/Charts'
import PotDialogs, {PotDialogState} from '@/components/pages/pots/PotDialogs'
import {useData} from '../../util/DataContext'
import {formatCurrency, percent} from '../../util/helper'

const PotsPage = () => {
    const {pots} = useData();
    const [dialog, setDialog] = useState<PotDialogState>({mode: 'closed'});

    return (
        <section>
            <Heading text='Pots' addLabel='Add New Pot' onAdd={() => setDialog({mode: 'add'})}/>

            {pots.length === 0 ? (
                <Card useFullWidth>
                    <p className='text-4 text-grey-500'>No pots yet. Add one to start saving towards a goal.</p>
                </Card>
            ) : (
                <div className='grid grid-cols-1 xl:grid-cols-2 gap-6'>
                    {pots.map(pot => (
                        <Card key={pot.name} useFullWidth>
                            <CategoryHeader color={pot.theme} category={pot.name} kind='Pot'
                                            onEdit={() => setDialog({mode: 'edit', pot})}
                                            onDelete={() => setDialog({mode: 'delete', pot})}/>
                            <div className='my-8'>
                                <div className='flex items-center justify-between mb-4'>
                                    <p className='text-4 text-grey-500'>Total Saved</p>
                                    <p className='text-1'>{formatCurrency(pot.total, true)}</p>
                                </div>
                                <ProgressBar value={pot.total} max={pot.target} color={pot.theme}
                                             label={`${pot.name}: ${formatCurrency(pot.total, true)} of ${formatCurrency(pot.target)} saved`}/>
                                <div className='flex items-center justify-between mt-3'>
                                    <p className='text-5-bold text-grey-500'>{percent(pot.total, pot.target).toFixed(2)}%</p>
                                    <p className='text-5 text-grey-500'>Target of {formatCurrency(pot.target)}</p>
                                </div>
                            </div>
                            <div className='grid grid-cols-2 gap-4'>
                                <Button type='button-secondary' onClick={() => setDialog({mode: 'deposit', pot})}
                                        ariaLabel={`Add money to ${pot.name}`}>
                                    <span aria-hidden='true'>+</span>
                                    <span>Add Money</span>
                                </Button>
                                <Button type='button-secondary' onClick={() => setDialog({mode: 'withdraw', pot})}
                                        disabled={pot.total <= 0} ariaLabel={`Withdraw from ${pot.name}`}>
                                    Withdraw
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <PotDialogs state={dialog} onClose={() => setDialog({mode: 'closed'})}/>
        </section>
    );
}

export default PotsPage;
