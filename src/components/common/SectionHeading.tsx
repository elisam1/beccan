interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const kickerColor = theme === 'dark' ? 'text-[#E9B83F]' : 'text-[#54247F]';
  const titleColor = theme === 'dark' ? 'text-[#FAF9FC]' : 'text-[#30203F]';
  const subtitleColor = theme === 'dark' ? 'text-[#C8C0D0]' : 'text-[#4A4052]';

  return (
    <div
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {kicker && (
        <p
          className={`text-xs uppercase tracking-[0.18em] font-medium mb-3 ${kickerColor}`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}