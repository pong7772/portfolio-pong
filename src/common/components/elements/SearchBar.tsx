import { BiSearchAlt as SearchIcon, BiX as ClearIcon } from 'react-icons/bi';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  onClearSearch,
}) => {
  return (
    <div className='flex w-full items-center sm:w-auto'>
      <div className='relative w-full'>
        <SearchIcon
          size={18}
          className='absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400'
        />
        <input
          type='text'
          placeholder='Filter items...'
          className='w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-9 text-base text-neutral-900 transition-colors focus:border-indigo-500 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 sm:text-sm'
          value={searchTerm}
          onChange={onSearchChange}
        />
        {searchTerm && (
          <ClearIcon
            size={20}
            className='absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'
            onClick={onClearSearch}
          />
        )}
      </div>
    </div>
  );
};

export default SearchBar;
