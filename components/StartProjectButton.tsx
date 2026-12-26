"use client";

import type { ReactNode } from "react";
import { useBrief } from "@/components/BriefProvider";

export function StartProjectButton({
  children,
  className,
  projectName,
}: {
  children: ReactNode;
  className?: string;
  projectName?: string;
}) {
  const { openBrief } = useBrief();
  return (
    <button
      className={className}
      type="button"
      onClick={() => openBrief(projectName)}
    >
      {children}
    </button>
  );
}
