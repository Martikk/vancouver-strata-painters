"use client";

import { Printer } from "lucide-react";
import Button from "@/components/ui/Button";
import { track } from "@/lib/analytics";

export default function PrintButton() {
  return (
    <Button
      onClick={() => {
        track("summary_print");
        window.print();
      }}
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print or save as PDF
    </Button>
  );
}
