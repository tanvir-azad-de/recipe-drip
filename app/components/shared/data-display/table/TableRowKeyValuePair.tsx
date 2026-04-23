import { RegularText } from "@/app/components/ui/Texts";

interface TableRowKeyValuePairProps {
  attribute: string;
  value: boolean;
}
const TableRowKeyValuePair = ({
  attribute,
  value,
}: TableRowKeyValuePairProps) => {
  return (
    <div className="flex w-full items-center justify-between rounded-xl border border-white/70 bg-white/80 px-4 py-3 my-3 shadow-sm">
      <RegularText className="text-sm font-medium text-primary sm:text-base">
        {attribute}
      </RegularText>
      <RegularText className={`${value ? "text-brandColor-800" : "text-slate-500"} text-sm font-bold uppercase tracking-[0.12em] sm:text-base`}>
        {value ? "Yes" : "No"}
      </RegularText>
    </div>
  );
};

export { TableRowKeyValuePair };
