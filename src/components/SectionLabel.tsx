import type { ReactNode } from 'react';

type SectionLabelProps = {
  index: string;
  children: ReactNode;
};

export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="section-label">
      {index} / {children}
    </p>
  );
}
