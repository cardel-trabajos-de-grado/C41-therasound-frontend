"use client";

import { Action } from "@/ui/typography";
import { ArrowLeftFromLineIcon } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
  label: string;
}
export function ReturnButton({ label }: Props) {
  const router = useRouter();
  return (
    <Action
      as="button"
      onClick={() => router.back()}
      variant="ghost"
      className="ml-auto text-sm font-normal text-muted-foreground"
    >
      <ArrowLeftFromLineIcon strokeWidth={2.5} className="mr-2" />
      {label}
    </Action>
  );
}
