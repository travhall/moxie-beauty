import type { CSSProperties, ReactNode } from "react";

interface FramedPhotoProps {
  /** Side of the big top curve. The big bottom curve sits diagonally opposite. */
  lean?: "left" | "right";
  /** Size the frame here (width, height or aspect ratio). */
  className?: string;
  style?: CSSProperties;
  /** The photo, usually a `next/image` with `fill`. */
  children: ReactNode;
}

/**
 * Petal-shaped photo with a gradient line floating just outside it.
 * Styles live under "Framed petal photos" in app/globals.css.
 */
export default function FramedPhoto({
  lean = "left",
  className = "",
  style,
  children,
}: FramedPhotoProps) {
  return (
    <div className={`framed framed-${lean} ${className}`} style={style}>
      <div className="framed-photo">{children}</div>
    </div>
  );
}
