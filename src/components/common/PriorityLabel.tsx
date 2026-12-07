interface PriorityLabelProps {
  priority: 'Normal' | 'Important' | 'Urgent';
  className?: string;
}

export function PriorityLabel({ priority, className = '' }: PriorityLabelProps) {
  const styles = {
    Normal: 'bg-[#FAF9FC] text-[#54247F] border border-[#D4C8E0]',
    Important: 'bg-[#FEF7E8] text-[#C4962E] border border-[#E9B83F]',
    Urgent: 'bg-[#FFF0F5] text-[#A02040] border border-[#E0A0C0]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] rounded ${styles[priority]} ${className}`}
    >
      {priority}
    </span>
  );
}