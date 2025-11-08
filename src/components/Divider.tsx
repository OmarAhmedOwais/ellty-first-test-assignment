interface DividerProps {
  className?: string;
}

export function Divider({ className = "" }: DividerProps) {
  return (
    <div className={`flex px-[15px] py-[10px] ${className}`}>
      <div className="w-full h-[0.7px] bg-[#CDCDCD]"></div>
    </div>
  );
}
