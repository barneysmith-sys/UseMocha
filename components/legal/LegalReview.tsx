import type { ReactNode } from "react";

export function Flag({ children }: { children: ReactNode }) {
  return <span className="ml-flag">{children}</span>;
}
