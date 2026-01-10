// components/right-panel/types.ts
export type LinkItem = {
    label: string;
    href: string;
    dept?: "SSC" | "Railway" | "Police" | "State" | "Other";
    updated?: string;
  };