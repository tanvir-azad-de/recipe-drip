import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';

interface SelectSingleProps{
    data: {key: string, label: string}[];
    label: string;
    value: string;
    onChange: (value: string) => void;
}
export default function SelectSingle({data, label, value, onChange}:SelectSingleProps) {
  const selectId = React.useId();
  const labelId = `${selectId}-label`;

  return (

    <FormControl sx={{ mb: 2, width: '100%' }} size="small">
        <InputLabel id={labelId}>{label}</InputLabel>
        <Select
          labelId={labelId}
          id={selectId}
          value={value}
          label={label}
          sx={{ borderRadius: 2 }}
          onChange={(e:SelectChangeEvent) => onChange(e.target.value)}
          >
            {data.map((option) => (
              <MenuItem key={option.key} value={option.key}>
                {option.label}
              </MenuItem>
            ))}
          
        </Select>
      </FormControl>
  );
}