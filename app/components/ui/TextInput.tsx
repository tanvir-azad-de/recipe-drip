import React, { ReactNode } from 'react'
import { SmallText } from './Texts'

interface InputProps {
    type: string;
    placeholder: string;
    value: string;
    label?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    className?: string;
    startIcon?: ReactNode;
    onClickStartIcon?: () => void;
    endIcon?: ReactNode;
    onClickEndIcon?: () => void;

}
const TextInput = ({ type, placeholder, label, value, onChange, className = "", endIcon, startIcon, onClickStartIcon, onClickEndIcon }: InputProps) => {
    

    return (
        <>
            <SmallText className={`font-bold mb-2 ${!label ? "hidden" : ""}`}>{label}</SmallText>
            
            <div className="w-full min-h-14 rounded-2xl border border-brandColor-100 bg-white px-3 py-2 shadow-sm transition-colors focus-within:border-brandColor focus-within:shadow-card flex flex-row justify-center items-center">
                {startIcon && <span onClick={onClickStartIcon} className="p-1 pr-2">
                    {startIcon}
                </span>
                }
                <input
                    type={type}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    className={`ml-2 flex-1 bg-transparent text-primary placeholder:text-slate-400 focus:outline-none ${className}`}
                />
                {endIcon &&
                    <span onClick={onClickEndIcon} className="p-1">
                        {endIcon}
                    </span>
                }
            </div>
        </>
    )
}

export default TextInput