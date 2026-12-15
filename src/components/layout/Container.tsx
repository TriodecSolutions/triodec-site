import { cn } from "@/lib/utils";
import * as React from "react";

export function Container({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("container-page", className)} {...rest}>
      {children}
    </div>
  );
}
