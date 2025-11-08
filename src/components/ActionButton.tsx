interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

export function ActionButton({ onClick, children, className = "" }: ActionButtonProps) {
  return (
    <div className={`px-[15px] py-[10px] bg-white ${className}`}>
      <button
        onClick={onClick}
        className="w-full h-[40px] flex items-center justify-center rounded-[4px] bg-[#FFCE22] hover:bg-[#FFD84D] transition-colors"
      >
        <span className="text-[#1F2128] text-[14px] font-normal leading-[130%]">
          {children}
        </span>
      </button>
    </div>
  );
}
