"use client";

import { Button } from "@/components/ui/Button";
import { ArrowDown } from "@/components/icons";
import { OPEN_CASE_STUDY } from "@/components/SlideViewer";

/** Scrolls to the case study on the same page. With a mouse or trackpad it
 * also opens the slides full screen; on touch devices it only scrolls. */
export function CaseStudyButton({ label }: { label: string }) {
  function open() {
    const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("case-study")?.scrollIntoView({
      // Jump straight there when the overlay is about to cover the page, so
      // closing it leaves the reader at the case study.
      behavior: desktop || reduced ? "instant" : "smooth",
    });
    if (desktop) window.dispatchEvent(new Event(OPEN_CASE_STUDY));
  }

  return (
    <Button onClick={open}>
      {label}
      <ArrowDown className="size-5" />
    </Button>
  );
}
