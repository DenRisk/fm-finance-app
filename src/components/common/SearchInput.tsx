import React from 'react';
import Icon from '@/components/common/Icon'

type SearchInputProps = {
    placeholder: string
    value: string
    onChange: (value: string) => void
}

const SearchInput = ({placeholder, value, onChange}: SearchInputProps) => {
    return (
        <label className='flex min-w-0 flex-1 md:flex-none md:w-80 gap-x-4 py-3 px-5 text-4 border border-solid border-beige-500 rounded-lg hover:border-grey-500 focus-within:border-grey-900'>
            <span className='sr-only'>{placeholder}</span>
            <input
                type='search'
                value={value}
                onChange={event => onChange(event.target.value)}
                className='w-full min-w-0 bg-transparent text-grey-900 placeholder:text-beige-500 outline-none'
                placeholder={placeholder}
            />
            <Icon id='search'/>
        </label>
    );
};

export default SearchInput;
