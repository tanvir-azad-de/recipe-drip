import { HeadingText } from "@/app/components/ui/Texts"
import { Button } from "@/app/components/ui/Button";
import capitalize from "@/app/utils/capitalize";

interface SectionHeaderProps {
  headerText: string;
  setIsExpanded?: () => void;
  isExpanded?: boolean;
  showExpandButton?: boolean;
}

const SectionHeader = ({ headerText, setIsExpanded, isExpanded, showExpandButton }: SectionHeaderProps) => {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b border-brandColor-100 pb-4">
      <div>
        <div className="mb-2 font-montserrat text-[11px] font-semibold uppercase tracking-[0.24em] text-brandColor">
          Curated collection
        </div>
        <HeadingText className="mb-0 leading-none">{capitalize(headerText)}</HeadingText>
      </div>
      <Button size="small" onClick={setIsExpanded} className={`${showExpandButton ? "" : "hidden"} rounded-full border border-brandColor-200 px-4 py-2`}>
        {`Show ${isExpanded ? "Less" : "More"}`}
      </Button>
    </div>
  )
}

export default SectionHeader