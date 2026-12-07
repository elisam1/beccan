interface SchoolWordmarkProps {
  variant?: 'purple' | 'white' | 'gold' | 'plum';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function SchoolWordmark({
  variant = 'purple',
  size = 'md',
  className = '',
}: SchoolWordmarkProps) {
  const textColor =
    variant === 'white'
      ? 'text-[#FFFFFF]'
      : variant === 'gold'
        ? 'text-[#E9B83F]'
        : variant === 'plum'
          ? 'text-[#30203F]'
          : 'text-[#54247F]';

  const accentColor =
    variant === 'white'
      ? 'bg-[#E9B83F]'
      : variant === 'gold'
        ? 'bg-[#30203F]'
        : variant === 'plum'
          ? 'bg-[#E9B83F]'
          : 'bg-[#E9B83F]';

  const sizeClass =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-lg sm:text-xl';

  return (
    <span className={`inline-flex flex-col items-start whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`font-serif ${sizeClass} font-semibold uppercase tracking-[0.12em] leading-none ${textColor}`}
      >
        Beccan School
      </span>
      <span className={`mt-1.5 h-[2px] w-8 ${accentColor}`} aria-hidden="true" />
    </span>
  );
}