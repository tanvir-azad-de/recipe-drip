import { Switch } from '@mui/material';
import * as React from 'react';
import { RegularText } from './Texts';

interface SearchFilterProps {
  onChange: (value: boolean) => void;
  checked: boolean;
  label: string;
}

const SwitchWithLabel = ({ label, checked, onChange }: SearchFilterProps) => {

  return (
    <div className='w-full flex flex-row items-center justify-center rounded-2xl border border-brandColor-100 bg-white px-2'>
      <Switch sx={{
        '& .MuiSwitch-switchBase.Mui-checked': {
          color: '#F26522', 
        },
        '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
          backgroundColor: '#F26522', 
        },
      }} 
      checked={checked} 
      onChange={(_, v) => {
        if (typeof v === "boolean") {
          onChange(v)
        }
      }} />
      <RegularText className='w-full text-primary'>{label}</RegularText>
    </div>
  );
};

export default SwitchWithLabel;
