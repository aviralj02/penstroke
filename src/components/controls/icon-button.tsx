import { Tooltip } from "@/components/tooltip/tooltip";
import type { IconButtonProps, IconButtonSize } from "@/types/controls";

const SIZES: Record<IconButtonSize, string> = {
  small: "size-8 rounded-[10px]",
  inset:
    "size-7.5 rounded-[7px] max-sm:relative max-sm:w-9 max-sm:after:absolute max-sm:after:inset-x-0 max-sm:after:-inset-y-[3px] max-[22rem]:w-7.5 max-[21rem]:w-6.5",
};

export function IconButton({ icon, label, size, ...props }: IconButtonProps) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        className={`group grid shrink-0 place-items-center text-ink transition duration-200 ease-glide hover:bg-ink/6 active:scale-92 disabled:pointer-events-none disabled:opacity-30 ${SIZES[size]}`}
        {...props}
      >
        {icon}
      </button>
    </Tooltip>
  );
}
