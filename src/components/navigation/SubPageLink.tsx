import React from 'react';
import Link from 'next/link'
import {PageIds} from '../../types/page'
import Icon from '@/components/common/Icon'

type QuickLinkTitleProps = {
    title: string;
    pageId: PageIds;
    linkLabel?: string;
}

const SubPageLink = ({title, pageId, linkLabel = 'See Details'}: QuickLinkTitleProps) => {
    return (
        <div className='flex justify-between items-center'>
            <h2 className='text-2'>{title}</h2>
            <Link href={pageId} className='flex items-center gap-x-3 text-4 text-grey-500 hover:text-grey-900'>
                {linkLabel} <span className='sr-only'>{title}</span>
                <Icon id='caretRight' pointer={true} useCurrentColor={true}/>
            </Link>
        </div>
    );
};

export default SubPageLink;
