import React from 'react';
import SubPageLink from '@/components/navigation/SubPageLink'
import {PageIds} from '../../../types/page'
import TotalSaved from '@/components/pages/overview/TotalSaved'
import PotsCategories from '@/components/pages/overview/PotsCategories'
import {useData} from '../../../util/DataContext'

const PotsOverview = () => {
    const {pots} = useData()
    const totalSaved = pots.reduce((acc, pot) => acc + pot.total, 0)

    return (
        <div className='flex flex-col gap-y-5'>
            <SubPageLink title='Pots' pageId={PageIds.POTS}/>
            <div className='grid gap-5 grid-cols-1 md:grid-cols-2'>
                <TotalSaved totalSaved={totalSaved}/>
                <PotsCategories categories={pots.slice(0, 4)}/>
            </div>
        </div>
    );
};

export default PotsOverview;
