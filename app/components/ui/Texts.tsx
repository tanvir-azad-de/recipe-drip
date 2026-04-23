import { TextHTMLProps, TextProps } from "@/app/types/common/components"
import parse from 'html-react-parser';
const textClass = "text-primary group-hover:text-brandColor transition-colors";
const textClassLight = "text-slate-600";

const RegularText = ({className = "", children}:TextProps) => {
    return(
        <p className={`font-gentiumPlus ${textClass} ${className} `}>{children}</p>
    )
}

const HeadingText = ({className = "", children}:TextProps) => {
    return(
        <h1 className={`m-0 mb-1 text-2xl xl:text-3xl ${textClass} font-montserrat ${className}`}>{children}</h1>
    )
}

const SubHeadingText = ({className = "", children}:TextProps) => {
    return(
        <h1 className={`text-2xl xl:text-3xl ${textClass} font-gentiumPlus font-bold ${className}`}>{children}</h1>
    )
}


const SmallText = ({className = "", children}:TextProps) => {
    return(
        <p className={`${textClassLight} text-sm font-montserrat ${className}`}>{children}</p>
    )
}

const RegularTextHTML = ({text, className = ""}:TextHTMLProps) => {
    return(
        <div className={`${textClass} font-gentiumPlus text-left leading-8 [&_a]:text-brandColor [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:ml-5 [&_li]:mb-3 [&_li]:text-[1.06rem] [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_p]:mb-4 [&_p]:text-[1.06rem] [&_p]:leading-8 [&_strong]:font-semibold [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 ${className}`}>
            {parse(text || "")}
        </div>
    )
}


export {
    RegularText,
    HeadingText,
    SmallText,
    RegularTextHTML,
    SubHeadingText
}