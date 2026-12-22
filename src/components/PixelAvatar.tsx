import React from 'react';
import { PERSONA_TYPES, TypeId } from '@/lib/types';

interface PixelAvatarProps {
  typeId: TypeId;
  size?: number;
  className?: string;
  showFrame?: boolean;
  animated?: boolean;
}

// Each character is drawn on a crisp 16x16 pixel grid with a unique silhouette,
// headgear/hair, outfit accent, and signature prop.
export function PixelAvatar({
  typeId,
  size = 128,
  className = '',
  showFrame = false,
  animated = true,
}: PixelAvatarProps) {
  const type = PERSONA_TYPES[typeId];
  const { primary, primaryDark, secondary, accent, hair, skin, surface } = type.palette;

  const rects: Array<[number, number, number, number, string]> = [
    // Ground shadow
    [4, 15, 8, 1, 'rgba(20, 32, 42, 0.16)'],
    // Boots
    [5, 13, 2, 2, '#2B2D42'],
    [9, 13, 2, 2, '#2B2D42'],
    // Legs / pants
    [5, 11, 2, 2, primaryDark],
    [9, 11, 2, 2, primaryDark],
    [7, 11, 2, 1, primaryDark],
    // Torso / tunic
    [4, 8, 8, 3, primary],
    [5, 8, 6, 3, primary],
    [7, 8, 2, 3, secondary],
    // Arms
    [3, 8, 1, 3, skin],
    [12, 8, 1, 3, skin],
    [3, 8, 1, 2, primaryDark],
    [12, 8, 1, 2, primaryDark],
    // Face
    [5, 4, 6, 4, skin],
    // Eyes
    [6, 5, 1, 1, '#1E242B'],
    [9, 5, 1, 1, '#1E242B'],
    // Subtle cheek pixels
    [5, 6, 1, 1, 'rgba(232, 128, 112, 0.45)'],
    [10, 6, 1, 1, 'rgba(232, 128, 112, 0.45)'],
    // Base hair
    [4, 3, 8, 1, hair],
    [4, 4, 1, 2, hair],
    [11, 4, 1, 2, hair],
  ];

  // Unique headgear, hair style & prop per archetype
  switch (typeId) {
    case 'E-H_R-H': // Visionary Architect: architect beret + golden blueprint scroll
      rects.push(
        [4, 2, 7, 1, primaryDark],
        [5, 1, 5, 1, primary],
        [10, 2, 1, 1, accent],
        // Blueprint scroll in right hand
        [12, 6, 3, 4, '#FFFFFF'],
        [13, 6, 1, 4, accent],
        [12, 5, 3, 1, accent],
        // Tie/belt
        [4, 10, 8, 1, accent],
      );
      break;

    case 'E-H_R-M': // Agile Innovator: spiky creative hair + glowing lightbulb
      rects.push(
        [5, 2, 2, 1, hair],
        [8, 2, 3, 1, hair],
        [6, 1, 1, 1, hair],
        // Glowing bulb floating top-right
        [13, 2, 2, 2, '#FFE066'],
        [12, 3, 1, 1, '#FFE066'],
        [15, 3, 1, 1, '#FFE066'],
        [13, 4, 2, 1, '#ADB5BD'],
        [13, 1, 2, 1, accent],
        // Scarf
        [5, 7, 6, 1, accent],
      );
      break;

    case 'E-H_R-L': // Future Thinker: flowing hair + floating star orb
      rects.push(
        [3, 4, 1, 4, hair],
        [12, 4, 1, 3, hair],
        [5, 2, 6, 1, hair],
        // Floating cosmic orb
        [1, 3, 2, 2, accent],
        [2, 2, 1, 1, '#FFE599'],
        [0, 4, 1, 1, '#FFE599'],
        // Cape edge
        [4, 8, 1, 3, secondary],
        [11, 8, 1, 3, secondary],
      );
      break;

    case 'E-M_R-H': // Strategic Coordinator: crisp cap + command flag
      rects.push(
        [4, 2, 8, 1, primaryDark],
        [5, 1, 6, 1, primary],
        [7, 2, 2, 1, accent],
        // Flagpole & banner
        [13, 2, 1, 11, '#5C4033'],
        [14, 2, 2, 3, accent],
        [14, 3, 1, 1, '#FFFFFF'],
        // Belt buckle
        [7, 10, 2, 1, accent],
      );
      break;

    case 'E-M_R-M': // All-Round Balancer: neat hair + twin badge / scales
      rects.push(
        [5, 2, 6, 1, hair],
        [4, 3, 1, 1, secondary],
        // Balance scales bar
        [12, 6, 4, 1, accent],
        [13, 5, 1, 6, accent],
        [12, 7, 1, 2, secondary],
        [15, 7, 1, 2, secondary],
        // Warm heart badge
        [7, 9, 2, 1, accent],
      );
      break;

    case 'E-M_R-L': // Trailblazing Wanderer: explorer sunhat + compass/map
      rects.push(
        [2, 3, 12, 1, '#C49A6C'],
        [4, 2, 8, 1, '#A47E53'],
        [5, 1, 6, 1, accent],
        // Rolled map backpack peeking left
        [2, 7, 2, 4, '#8D5B4C'],
        // Compass in hand
        [13, 8, 2, 2, accent],
        [13, 8, 1, 1, '#FFFFFF'],
      );
      break;

    case 'E-L_R-H': // Precision Empiricist: smart glasses + magnifying glass
      rects.push(
        [5, 2, 6, 1, hair],
        // Glasses frame
        [5, 5, 3, 2, 'rgba(255,255,255,0.25)'],
        [8, 5, 3, 2, 'rgba(255,255,255,0.25)'],
        [7, 5, 2, 1, '#1E242B'],
        // Magnifying glass
        [12, 5, 3, 3, '#D8F3FF'],
        [12, 5, 3, 1, accent],
        [12, 7, 3, 1, accent],
        [14, 8, 1, 2, '#5C4033'],
        // Crisp collar
        [6, 8, 4, 1, '#FFFFFF'],
      );
      break;

    case 'E-L_R-M': // Steady Analyst: side-parted hair + data tablet
      rects.push(
        [4, 2, 6, 1, hair],
        [10, 2, 1, 1, secondary],
        // Data tablet in hand
        [12, 7, 3, 4, '#1E293B'],
        [13, 8, 1, 2, '#4FD1C5'],
        [14, 9, 1, 1, accent],
        // Tie
        [7, 8, 2, 2, '#FFFFFF'],
        [7, 10, 2, 1, accent],
      );
      break;

    case 'E-L_R-L': // Trend Scout: cozy hood/beanie + glowing lantern
      rects.push(
        [4, 2, 8, 1, secondary],
        [5, 1, 6, 1, primary],
        [7, 0, 2, 1, accent],
        // Lantern / radar glow
        [13, 6, 2, 3, '#FFE08A'],
        [13, 5, 2, 1, primaryDark],
        [13, 9, 2, 1, primaryDark],
        [12, 7, 1, 1, 'rgba(255, 224, 138, 0.5)'],
        [15, 7, 1, 1, 'rgba(255, 224, 138, 0.5)'],
      );
      break;
  }

  const svg = (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={`pixel-avatar ${animated ? 'pixel-float' : ''} ${className}`}
      role="img"
      aria-label={`${type.content['zh-TW'].name} (${typeId})`}
    >
      {rects.map(([x, y, w, h, fill], idx) => (
        <rect key={idx} x={x} y={y} width={w} height={h} fill={fill} />
      ))}
    </svg>
  );

  if (!showFrame) {
    return svg;
  }

  return (
    <div
      className="pixel-frame"
      style={{
        backgroundColor: surface,
        borderColor: `${primary}33`,
        width: size + 28,
        height: size + 28,
      }}
    >
      {svg}
    </div>
  );
}
