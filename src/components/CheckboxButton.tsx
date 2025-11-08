import { CheckmarkIcon } from "./CheckmarkIcon";

interface CheckboxButtonProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  className?: string;
}

export function CheckboxButton({ checked, onChange, label, className = "" }: CheckboxButtonProps) {
  return (
    <button
      onClick={onChange}
      className={`group w-[23px] h-[23px] flex items-center justify-center rounded-[6px] border transition-all ${
        checked 
          ? "border-[#E0E0E0] bg-[#F5F5F5] hover:bg-[#2F80ED] hover:border-[#2F80ED]" 
          : "border-[#E0E0E0] bg-white hover:bg-[#F5F5F5] hover:border-[#BDBDBD]"
      } ${className}`}
      aria-label={label}
    >
      {checked && (
        <svg
          className="w-[12px] h-[8px]"
          viewBox="0 0 14 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.75 0.75L8.97857 4.52143L5.20714 8.29286L0.75 4.17857"
            stroke="#828282"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="group-hover:stroke-white transition-all"
          />
        </svg>
      )}
    </button>
  );
}
