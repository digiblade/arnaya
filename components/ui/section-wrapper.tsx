import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";

type SectionWrapperProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export function SectionWrapper({ id, children, className = "" }: SectionWrapperProps) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-24 ${className}`.trim()}>
      <Container>{children}</Container>
    </section>
  );
}
