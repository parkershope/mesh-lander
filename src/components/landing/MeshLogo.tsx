"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const GRID_COLORS = [
  ["#4239ca", "#858be3", "#433d95"],
  ["#7f8bf9", "#473abe", "#e3e6f5"],
  ["#4036cb", "#e2e4fb", "#473e9b"],
];

// Row-by-row left-to-right order: 0,1,2,3,4,5,6,7,8
function getDelay(row: number, col: number) {
  return (row * 3 + col) * 0.045;
}

export function MeshLogo({
  size = 32,
  animated = false,
}: {
  size?: number;
  animated?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  if (!animated) {
    return (
      <Image
        src="/mesh-logo.jpg"
        alt="Mesh"
        width={size}
        height={size}
        className="rounded-sm"
        priority
      />
    );
  }

  const gap = size * 0.075;
  const squareSize = (size - gap * 2) / 3;
  const radius = squareSize * 0.22;

  return (
    <div
      className="relative cursor-pointer"
      style={{ width: size, height: size }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {GRID_COLORS.map((row, rowIdx) =>
        row.map((color, colIdx) => (
          <motion.div
            key={`${rowIdx}-${colIdx}`}
            className="absolute"
            style={{
              width: squareSize,
              height: squareSize,
              left: colIdx * (squareSize + gap),
              top: rowIdx * (squareSize + gap),
              backgroundColor: color,
              borderRadius: radius,
            }}
            animate={
              hovered
                ? {
                    scale: [1, 1.3, 1],
                    transition: {
                      duration: 0.35,
                      delay: getDelay(rowIdx, colIdx),
                      ease: [0.25, 1, 0.5, 1],
                    },
                  }
                : {
                    scale: 1,
                    transition: { duration: 0.2 },
                  }
            }
          />
        ))
      )}
    </div>
  );
}
