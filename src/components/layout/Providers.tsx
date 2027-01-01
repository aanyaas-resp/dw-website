"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { ContactProvider } from "@/components/layout/ContactModal";
import FloatingButtons from "@/components/layout/FloatingButtons";
import IntroLoader from "@/components/effects/IntroLoader";
import CustomCursor from "@/components/effects/CustomCursor";
import SmoothScroll from "@/components/effects/SmoothScroll";

// Global client providers: motion preferences, smooth scroll, contact modal, intro, cursor and floating UI.
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <ContactProvider>
        <IntroLoader />
        <CustomCursor />

        {children}
        <FloatingButtons />
      </ContactProvider>
    </MotionConfig>
  );
}
