import { ReactNode } from "react";

interface SelectionCardProps {
  children: ReactNode;
  className?: string;
}

export function SelectionCard({ children, className = "" }: SelectionCardProps) {
  return (
    <div className={`w-full max-w-[370px] bg-white rounded-[6px] border border-[#EEE] shadow-[0_0_4px_0_rgba(20,20,20,0.10),0_8px_15px_0_rgba(20,20,20,0.12)] overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
