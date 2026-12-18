"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { ContactProvider } from "./ContactModal";
import FloatingButtons from "./FloatingButtons";
import IntroLoader from "./IntroLoader";
import CustomCursor from "./CustomCursor";

// Global client providers: motion preferences, contact modal, intro, cursor and floating UI.
export default function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ContactProvider>
        <IntroLoader />
        <CustomCursor />
    
        {children}
        <FloatingButtons />
      </ContactProvider>
    </MotionConfig>
  );
}
