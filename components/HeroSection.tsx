"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";

const RobotScene = dynamic(() => import("./RobotScene"), { ssr: false });

// ----------------------------------
// Magnetic Button
// ----------------------------------

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  primary?: boolean;
}

interface Offset {
  x: number;
  y: number;
}

interface PointerPosition {
  x: number;
  y: number;
}

interface HeroButtonStyle extends CSSProperties {
  "--mouse-x": string;
  "--mouse-y": string;
}

function MagneticButton({
  children,
  href,
  primary = false,
}: MagneticButtonProps) {
  const [offset, setOffset] = useState<Offset>({
    x: 0,
    y: 0,
  });

  const [pointer, setPointer] = useState<PointerPosition>({
    x: 50,
    y: 50,
  });

  function handleMouseMove(
    event: MouseEvent<HTMLAnchorElement>
  ) {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setPointer({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });

    // Magnetic pull toward the cursor.
    setOffset({
      x: (x - rect.width / 2) * 0.12,
      y: (y - rect.height / 2) * 0.12,
    });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  }

  const buttonStyle: HeroButtonStyle = {
    "--mouse-x": `${pointer.x}%`,
    "--mouse-y": `${pointer.y}%`,
    transform: `translate(${offset.x}px, ${offset.y}px)`,
  };

  return (
    <a
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={buttonStyle}
      className={`hero-button ${
        primary
          ? "hero-button-primary"
          : "hero-button-secondary"
      }`}
    >
      <span>{children}</span>

      <span
        className="hero-button-arrow"
        aria-hidden="true"
      >
        ↗
      </span>
    </a>
  );
}

// ----------------------------------
// Hero Component
// ----------------------------------

export default function Hero() {
  const [showRobot, setShowRobot] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const updateRobotVisibility = () => setShowRobot(media.matches);

    updateRobotVisibility();
    media.addEventListener("change", updateRobotVisibility);
    return () => media.removeEventListener("change", updateRobotVisibility);
  }, []);

  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden"
    >
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-layout">
        {/* Left: text and actions */}
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            AVAILABLE FOR FREELANCE
          </div>

          <p className="hero-eyebrow">
            CREATIVE DEVELOPER &amp; FULL-STACK ENGINEER
          </p>

          <h1 className="hero-title">
            AI-Agent &
            <br />
            automation workflows
            <br />
            <span>Optimization</span>
            <br />
            Specialist
          </h1>

          <p className="hero-description">
           Full-stack developer and AI agent specialist in Faisalabad,
            building smart chatbots, automation workflows and
            fast, responsive mobile and web apps 
          </p>

          <div className="hero-actions">
            <MagneticButton href="#skills" primary>
              View Skills
            </MagneticButton>

            <MagneticButton href="#contact">
              Get in Touch
            </MagneticButton>
          </div>
        </div>

        {showRobot && (
          <div className="hero-visual">
            <div className="robot-halo" aria-hidden="true" />
            <RobotScene />
            <div className="robot-caption">
              <span className="caption-dot" />
              <span>DESIGN · CODE · INNOVATE</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}