import type { ReactNode } from 'react';

type SectionLabelProps = {
  index: string;
  children: ReactNode;
};

export default function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <h2 className="section-label">
      {index} / {children}
    </h2>
  );
}
