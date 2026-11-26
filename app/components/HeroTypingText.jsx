"use client";

import { useEffect, useState } from "react";

const BADGE_TEXT = "Smart financial growth";
const HEADING_TEXT = "Build wealth with clarity.";

function Cursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] animate-pulse bg-current"
    />
  );
}

export default function HeroTypingText() {
  const [badgeCount, setBadgeCount] = useState(0);
  const [headingCount, setHeadingCount] = useState(0);
  const [phase, setPhase] = useState("typing-badge");

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timer;

    if (prefersReducedMotion) {
      timer = setTimeout(() => {
        setBadgeCount(BADGE_TEXT.length);
        setHeadingCount(HEADING_TEXT.length);
        setPhase("done");
      }, 0);
      return () => clearTimeout(timer);
    }

    if (phase === "typing-badge") {
      if (badgeCount < BADGE_TEXT.length) {
        timer = setTimeout(() => {
          setBadgeCount((c) => c + 1);
        }, 55);
      } else {
        timer = setTimeout(() => {
          setPhase("typing-heading");
        }, 250);
      }
    } else if (phase === "typing-heading") {
      if (headingCount < HEADING_TEXT.length) {
        timer = setTimeout(() => {
          setHeadingCount((c) => c + 1);
        }, 65);
      } else {
        timer = setTimeout(() => {
          setPhase("pause");
        }, 2800);
      }
    } else if (phase === "pause") {
      timer = setTimeout(() => {
        setPhase("deleting-heading");
      }, 0);
    } else if (phase === "deleting-heading") {
      if (headingCount > 0) {
        timer = setTimeout(() => {
          setHeadingCount((c) => c - 1);
        }, 28);
      } else {
        timer = setTimeout(() => {
          setPhase("deleting-badge");
        }, 120);
      }
    } else if (phase === "deleting-badge") {
      if (badgeCount > 0) {
        timer = setTimeout(() => {
          setBadgeCount((c) => c - 1);
        }, 22);
      } else {
        timer = setTimeout(() => {
          setPhase("typing-badge");
        }, 400);
      }
    }

    return () => clearTimeout(timer);
  }, [badgeCount, headingCount, phase]);

  const showBadgeCursor =
    phase === "typing-badge" || phase === "deleting-badge";
  const showHeadingCursor =
    phase === "typing-heading" ||
    phase === "pause" ||
    phase === "deleting-heading";

  return (
    <>
      <p className="mb-4 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium tracking-wide text-blue-100 backdrop-blur-sm">
        <span className="sr-only">{BADGE_TEXT}</span>
        <span aria-hidden="true" className="inline-flex items-center">
          {"\u200B"}
          {BADGE_TEXT.slice(0, badgeCount)}
          {showBadgeCursor && <Cursor />}
        </span>
      </p>
      <h1 className="grid text-4xl font-black leading-tight md:text-6xl">
        <span className="sr-only">{HEADING_TEXT}</span>
        <span aria-hidden="true" className="invisible select-none col-start-1 row-start-1">
          {HEADING_TEXT}
        </span>
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {HEADING_TEXT.slice(0, headingCount)}
          {showHeadingCursor && <Cursor />}
        </span>
      </h1>
    </>
  );
}
