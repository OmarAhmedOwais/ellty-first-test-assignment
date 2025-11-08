import { CheckboxButton } from "./CheckboxButton";
import { Divider } from "./Divider";

interface SelectionListProps {
  title: string;
  items: string[];
  selectedItems: Set<string>;
  onItemToggle: (item: string) => void;
  onSelectAll: () => void;
  isAllSelected: boolean;
}

export function SelectionList({
  title,
  items,
  selectedItems,
  onItemToggle,
  onSelectAll,
  isAllSelected,
}: SelectionListProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="flex items-center justify-between h-[42px] px-[22px] pr-[15px] bg-white">
        <span className="text-[#1F2128] text-[14px] font-normal leading-[130%]">
          {title}
        </span>
        <div className="relative w-[35px] h-[35px] flex items-center justify-center">
          <CheckboxButton
            checked={isAllSelected}
            onChange={onSelectAll}
            label={`Select all ${title.toLowerCase()}`}
          />
        </div>
      </div>

      {/* Divider */}
      <Divider />

      {/* Item list */}
      <div className="bg-white">
        {items.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between h-[42px] px-[22px] pr-[15px] bg-white"
          >
            <span className="text-[#1F2128] text-[14px] font-normal leading-[130%]">
              {item}
            </span>
            <div className="relative w-[35px] h-[35px] flex items-center justify-center">
              <CheckboxButton
                checked={selectedItems.has(item)}
                onChange={() => onItemToggle(item)}
                label={`Select ${item}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
