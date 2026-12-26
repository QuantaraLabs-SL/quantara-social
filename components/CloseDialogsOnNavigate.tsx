"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function CloseDialogsOnNavigate() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll("dialog[open]").forEach((dialog) => {
      (dialog as HTMLDialogElement).close();
    });
  }, [pathname]);

  return null;
}
