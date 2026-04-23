import React from 'react'
import CancelIcon from '@mui/icons-material/Cancel';
import FilterListIcon from '@mui/icons-material/FilterList';
import { useMediaQuery, useTheme } from '@mui/material';
import { SearchFilterTypes } from '@/app/types/search/filters';
import TextInput from '@/app/components/ui/TextInput';

interface SearchInputBarProps {
  toggleDrawer: () => void;
  setSelectedValues: React.Dispatch<React.SetStateAction<SearchFilterTypes>>;
  selectedValues: SearchFilterTypes;
}
function SearchInputBar({ toggleDrawer, setSelectedValues, selectedValues }: SearchInputBarProps) {
  const theme = useTheme();
  const isLessThanMd = useMediaQuery(theme.breakpoints.down("md"))
  return (
    <div className='w-full'>
        <TextInput
          type="text"
          placeholder='Search recipes by name, ingredient, or vibe...'
          value={selectedValues.query}
          onChange={e => setSelectedValues(prev => ({ ...prev, query: e.target.value }))}
          startIcon={isLessThanMd ? <FilterListIcon style={{ color: "#1D3542", cursor: "pointer", }} /> : null}
          onClickStartIcon={toggleDrawer}
          endIcon={selectedValues.query.length > 0 && <CancelIcon style={{ color: "#1D3542", cursor: "pointer", }} />}
          onClickEndIcon={() => setSelectedValues(prev => ({ ...prev, query: "" }))}
        />

      <p className='mt-2 font-montserrat text-xs text-slate-500'>
        Tip: add filters first, then type a keyword for precise results.
      </p>
    </div>
  )
}

export default SearchInputBar