"use client";

import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCompactDevice, useLowPower } from "@/lib/use-low-power";

interface LiquidMetalButtonProps {
  label?: string;
  onClick?: () => void;
  viewMode?: "text" | "icon";
  // Additions for the Novadent site: navigation, form submit, arrow, and sizing.
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
  /** Pixels, or "100%" to fill the container. Defaults to a width that fits the label. */
  width?: number | "100%";
  height?: number;
}

const BASE_HEIGHT = 46;

export function LiquidMetalButton({
  label = "Get Started",
  onClick,
  viewMode = "text",
  href,
  type = "button",
  disabled = false,
  arrow = false,
  width,
  height = BASE_HEIGHT,
}: LiquidMetalButtonProps) {
  // Phones and touch devices get a static silver ring instead of a live WebGL canvas per button.
  const compact = useCompactDevice();
  const lowPower = useLowPower() || compact;
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([]);
  const shaderRef = useRef<HTMLDivElement>(null);
  const shaderMount = useRef<InstanceType<typeof ShaderMount> | null>(null);
  const buttonRef = useRef<HTMLElement | null>(null);
  const rippleId = useRef(0);
  const idleSpeed = useRef(0.6);

  const dimensions = useMemo(() => {
    if (viewMode === "icon") {
      return {
        width: "46px",
        height: "46px",
        innerWidth: "40px",
        innerHeight: "40px",
      };
    }
    // Roughly 8.4px per character at 14px semibold, plus padding and the optional arrow.
    const fit = Math.max(142, Math.round(label.length * 8.4 + 56 + (arrow ? 22 : 0)));
    const w = width ?? fit;
    const px = (n: number) => `${n}px`;
    return {
      width: typeof w === "number" ? px(w) : w,
      height: px(height),
      innerWidth: typeof w === "number" ? px(w - 6) : `calc(${w} - 6px)`,
      innerHeight: px(height - 6),
    };
  }, [viewMode, label, arrow, width, height]);

  useEffect(() => {
    const styleId = "shader-canvas-style-exploded";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.textContent = `
        .shader-container-exploded canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
        }
        @keyframes ripple-animation {
          0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.6;
          }
          100% {
            transform: translate(-50%, -50%) scale(4);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    if (lowPower) return;

    // Keep the metal still for visitors who prefer reduced motion
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    idleSpeed.current = reduce ? 0 : 0.6;

    const loadShader = async () => {
      try {
        if (shaderRef.current) {
          if (shaderMount.current?.dispose) {
            shaderMount.current.dispose();
          }

          shaderMount.current = new ShaderMount(
            shaderRef.current,
            liquidMetalFragmentShader,
            {
              u_repetition: 4,
              u_softness: 0.5,
              u_shiftRed: 0.3,
              u_shiftBlue: 0.3,
              u_distortion: 0,
              u_contour: 0,
              u_angle: 45,
              u_scale: 8,
              u_shape: 1,
              u_offsetX: 0.1,
              u_offsetY: -0.1,
            },
            undefined,
            idleSpeed.current,
            0,
            1, // minPixelRatio (library default is 2)
            150_000, // maxPixelCount
          );
        }
      } catch (error) {
        console.error("Failed to load shader:", error);
      }
    };

    loadShader();

    return () => {
      if (shaderMount.current?.dispose) {
        shaderMount.current.dispose();
        shaderMount.current = null;
      }
    };
  }, [lowPower]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (idleSpeed.current) shaderMount.current?.setSpeed?.(1);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    shaderMount.current?.setSpeed?.(idleSpeed.current);
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return;
    if (idleSpeed.current && shaderMount.current?.setSpeed) {
      shaderMount.current.setSpeed(2.4);
      setTimeout(() => {
        if (isHovered) {
          shaderMount.current?.setSpeed?.(1);
        } else {
          shaderMount.current?.setSpeed?.(idleSpeed.current);
        }
      }, 300);
    }

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = { x, y, id: rippleId.current++ };

      setRipples((prev) => [...prev, ripple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 600);
    }

    onClick?.();
  };

  const interactiveStyle: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: dimensions.width,
    height: dimensions.height,
    background: "transparent",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    zIndex: 40,
    transform: "none",
    transition:
      "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
    overflow: "hidden",
    borderRadius: "100px",
  };

  const interactiveProps = {
    ref: (el: HTMLElement | null) => {
      buttonRef.current = el;
    },
    onClick: handleClick,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onMouseDown: () => setIsPressed(true),
    onMouseUp: () => setIsPressed(false),
    style: interactiveStyle,
    "aria-label": label,
  };

  const rippleEls = ripples.map((ripple) => (
    <span
      key={ripple.id}
      style={{
        position: "absolute",
        left: `${ripple.x}px`,
        top: `${ripple.y}px`,
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background:
          "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
        pointerEvents: "none",
        animation: "ripple-animation 0.6s ease-out",
      }}
    />
  ));

  return (
    <div
      className="relative inline-block max-w-full"
      style={{ width: dimensions.width === "100%" ? "100%" : undefined, opacity: disabled ? 0.6 : 1 }}
    >
      <div
        style={{}}
      >
        <div
          style={{
            position: "relative",
            width: dimensions.width,
            height: dimensions.height,
            transition:
              "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
            transform: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: dimensions.width,
              height: dimensions.height,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
                transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, gap 0.4s ease",
              transform: "none",
              zIndex: 30,
              pointerEvents: "none",
            }}
          >
            {viewMode === "icon" && (
              <Sparkles
                size={16}
                style={{
                  color: "#f2f0ea",
                  filter: "drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.5))",
                  transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  transform: "scale(1)",
                }}
              />
            )}
            {viewMode === "text" && (
              <>
                <span
                  style={{
                    fontSize: "14px",
                    color: "#f2f0ea",
                    fontFamily: "var(--font-heading), system-ui, sans-serif",
                    fontWeight: 600,
                    letterSpacing: "0.01em",
                    textShadow: "0px 1px 2px rgba(0, 0, 0, 0.5)",
                    transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    transform: "scale(1)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </span>
                {arrow && (
                  <ArrowRight
                    size={15}
                    strokeWidth={2}
                    style={{
                      color: "#f2f0ea",
                      transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                      transform: isHovered ? "translateX(3px)" : "none",
                    }}
                  />
                )}
              </>
            )}
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: dimensions.width,
              height: dimensions.height,
                transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: dimensions.innerWidth,
                height: dimensions.innerHeight,
                margin: "3px",
                borderRadius: "100px",
                background: "linear-gradient(180deg, #202020 0%, #000000 100%)",
                boxShadow: isPressed
                  ? "inset 0px 2px 4px rgba(0, 0, 0, 0.4), inset 0px 1px 2px rgba(0, 0, 0, 0.3)"
                  : "none",
                transition:
                  "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: dimensions.width,
              height: dimensions.height,
                transition:
                "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease",
              transform: `${isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"}`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: dimensions.height,
                width: dimensions.width,
                borderRadius: "100px",
                boxShadow: isPressed
                  ? "0px 0px 0px 1px rgba(0, 0, 0, 0.5), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)"
                  : isHovered
                    ? "0px 0px 0px 1px rgba(0, 0, 0, 0.4), 0px 12px 6px 0px rgba(0, 0, 0, 0.05), 0px 8px 5px 0px rgba(0, 0, 0, 0.1), 0px 4px 4px 0px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.2)"
                    : "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 36px 14px 0px rgba(0, 0, 0, 0.02), 0px 20px 12px 0px rgba(0, 0, 0, 0.08), 0px 9px 9px 0px rgba(0, 0, 0, 0.12), 0px 2px 5px 0px rgba(0, 0, 0, 0.15)",
                transition:
                  "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
                background: "rgb(0 0 0 / 0)",
              }}
            >
              {lowPower ? (
                <div
                  aria-hidden="true"
                  style={{
                    borderRadius: "100px",
                    width: dimensions.width,
                    maxWidth: dimensions.width,
                    height: dimensions.height,
                    background:
                      "conic-gradient(from 200deg at 50% 50%, #7d7e83, #f2f2f5, #9c9da2, #ececf0, #85868b, #f6f6f8, #7d7e83)",
                  }}
                />
              ) : (
                <div
                  ref={shaderRef}
                  className="shader-container-exploded"
                  style={{
                    borderRadius: "100px",
                    overflow: "hidden",
                    position: "relative",
                    width: dimensions.width,
                    maxWidth: dimensions.width,
                    height: dimensions.height,
                    transition: "width 0.4s ease, height 0.4s ease",
                  }}
                />
              )}
              {/* Keeps the 3px rim silver all the way round: the shader's dark phase would otherwise vanish into a dark page. */}
              {!lowPower && (
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: dimensions.width,
                    height: dimensions.height,
                    borderRadius: "100px",
                    pointerEvents: "none",
                    mixBlendMode: "lighten",
                    background:
                      "linear-gradient(180deg, #dcdce0 0%, #b4b5ba 50%, #cfcfd4 100%)",
                  }}
                />
              )}
            </div>
          </div>

          {href ? (
            <Link href={href} {...interactiveProps}>
              {rippleEls}
            </Link>
          ) : (
            <button type={type} disabled={disabled} {...interactiveProps}>
              {rippleEls}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
