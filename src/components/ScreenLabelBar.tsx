interface ScreenLabelBarProps {
  label: string;
}

export function ScreenLabelBar({ label }: ScreenLabelBarProps) {
  return (
    <div className="w-full px-4 py-1 bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between shrink-0">
      <span className="font-label text-[12px] leading-4 tracking-[0.2px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {label}
      </span>
      <span className="font-label text-[12px] leading-4 tracking-[0.3px] font-medium text-light-primary dark:text-dark-primary">
        PulseApp
      </span>
    </div>
  );
}
