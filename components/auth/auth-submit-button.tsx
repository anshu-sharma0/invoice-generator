"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";

interface AuthSubmitButtonProps {
  idleLabel: string;
  pendingLabel: string;
}

export function AuthSubmitButton({
  idleLabel,
  pendingLabel,
}: AuthSubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button className="h-12 w-full text-base" disabled={pending} type="submit">
      {pending ? pendingLabel : idleLabel}
    </Button>
  );
}
