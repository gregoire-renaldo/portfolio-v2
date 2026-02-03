"use client";

import React from "react";
import { RoughNotation } from "react-rough-notation";
import { ReactNode } from "react";

interface RainbowHighlightProps {
  color: string;
  children: ReactNode;
}

export const RainbowHighlight = ({ color, children }: RainbowHighlightProps) => {
  const childText = typeof children === "string" ? children : "";
  const animationDuration = Math.floor(30 * childText.length);

  return (
    <RoughNotation
      type="highlight"
      multiline={true}
      padding={[0, 2]}
      iterations={1}
      animationDuration={animationDuration}
      color={color}
    >
      {children}
    </RoughNotation>
  );
};
