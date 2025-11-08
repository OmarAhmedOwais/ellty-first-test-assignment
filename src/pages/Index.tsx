import { useState } from "react";
import { SelectionCard } from "../components/SelectionCard";
import { SelectionList } from "../components/SelectionList";
import { ActionButton } from "../components/ActionButton";
import { Divider } from "../components/Divider";

export default function Index() {
  const [selectedPages, setSelectedPages] = useState<Set<string>>(new Set());
  const [isAllPagesChecked, setIsAllPagesChecked] = useState(false);

  const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];

  const handleAllPagesToggle = () => {
    if (isAllPagesChecked) {
      setSelectedPages(new Set());
      setIsAllPagesChecked(false);
    } else {
      setSelectedPages(new Set(pages));
      setIsAllPagesChecked(true);
    }
  };

  const handlePageToggle = (page: string) => {
    const newSelected = new Set(selectedPages);
    if (newSelected.has(page)) {
      newSelected.delete(page);
    } else {
      newSelected.add(page);
    }
    setSelectedPages(newSelected);
    setIsAllPagesChecked(newSelected.size === pages.length);
  };

  const handleDone = () => {
    console.log("Selected pages:", Array.from(selectedPages));
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-white px-4 pt-[85px]">
      <SelectionCard>
        <SelectionList
          title="All pages"
          items={pages}
          selectedItems={selectedPages}
          onItemToggle={handlePageToggle}
          onSelectAll={handleAllPagesToggle}
          isAllSelected={isAllPagesChecked}
        />
        
        <Divider />
        
        <ActionButton onClick={handleDone}>
          Done
        </ActionButton>
      </SelectionCard>
    </div>
  );
}
