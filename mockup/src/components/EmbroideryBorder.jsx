import { useMemo } from 'react';

const PALETTES = {
  rose: {
    blooms: ['#9E1B32', '#C93B54', '#E57A90', '#F4B6C2', '#7E1426'],
    highlights: ['#FBD6DF', '#FFE9EE'],
    leaves: ['#35522D', '#58703E', '#748C54'],
    stems: '#3E5933',
  },
  pastel: {
    blooms: ['#88B8DC', '#EFD17A', '#F7ECDA', '#A9CFE8', '#F2B8C6'],
    highlights: ['#FFFFFF', '#FFF8E6'],
    leaves: ['#6D9168', '#8BAE84', '#5A7A56'],
    stems: '#63845E',
  },
  lilac: {
    blooms: ['#7B529E', '#B393D4', '#E09AB6', '#956FB8', '#D2BCE8'],
    highlights: ['#F5EBFF', '#FFEBF3'],
    leaves: ['#4D6E48', '#6D8D65', '#3D5B39'],
    stems: '#4B6B46',
  },
  ivory: {
    blooms: ['#FFFFFF', '#F6E8CC', '#C59B5F', '#EAD3A8', '#FDF9F3'],
    highlights: ['#FFFFFF', '#FFFDF7'],
    leaves: ['#6C7E5F', '#8A9A7D', '#54664A'],
    stems: '#627356',
  },
};

function mulberry32(seedNum) {
  let a = seedNum >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(seed) {
  const str = String(seed ?? '1');
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const VIEWBOX_BY_ORIENTATION = {
  portrait: { w: 200, h: 260 },
  landscape: { w: 260, h: 200 },
  panorama: { w: 320, h: 180 },
};

function buildAnchorPoints(placement, density, rand) {
  const countScale = Math.max(0.5, Math.min(1.6, density));
  const anchors = [];

  const pushArc = (n, fn) => {
    const total = Math.max(3, Math.round(n * countScale));
    for (let i = 0; i < total; i += 1) {
      const t = total === 1 ? 0.5 : i / (total - 1);
      const pt = fn(t);
      anchors.push({
        nx: pt.nx + (rand() - 0.5) * 0.035,
        ny: pt.ny + (rand() - 0.5) * 0.035,
        scale: pt.scale ?? 1,
      });
    }
  };

  if (placement === 'corner') {
    // Bottom-right lush cluster with tapering tails up right & left along bottom
    pushArc(7, (t) => ({
      nx: 0.93 - Math.pow(t, 1.3) * 0.36,
      ny: 0.93 - Math.pow(1 - t, 1.4) * 0.28,
      scale: 0.72 + Math.sin(t * Math.PI) * 0.45,
    }));
    pushArc(4, (t) => ({
      nx: 0.89 - t * 0.14,
      ny: 0.91 - (1 - t) * 0.1,
      scale: 0.9 + rand() * 0.25,
    }));
  } else if (placement === 'side-bottom') {
    // Down the right edge and across the bottom edge
    pushArc(10, (t) => ({
      nx: 0.93 - Math.sin(t * Math.PI) * 0.02,
      ny: 0.1 + t * 0.82,
      scale: 0.75 + t * 0.35,
    }));
    pushArc(9, (t) => ({
      nx: 0.1 + t * 0.82,
      ny: 0.93 - Math.sin(t * Math.PI) * 0.02,
      scale: 0.75 + t * 0.35,
    }));
  } else if (placement === 'top') {
    // Floral crown / swag across top edge
    pushArc(11, (t) => ({
      nx: 0.08 + t * 0.84,
      ny: 0.075 + Math.sin(t * Math.PI) * 0.025,
      scale: 0.75 + Math.sin(t * Math.PI) * 0.35,
    }));
  } else if (placement === 'full-border') {
    pushArc(8, (t) => ({ nx: 0.08 + t * 0.84, ny: 0.065, scale: 0.78 }));
    pushArc(8, (t) => ({ nx: 0.08 + t * 0.84, ny: 0.935, scale: 0.82 }));
    pushArc(8, (t) => ({ nx: 0.065, ny: 0.1 + t * 0.8, scale: 0.78 }));
    pushArc(8, (t) => ({ nx: 0.935, ny: 0.1 + t * 0.8, scale: 0.82 }));
  } else if (placement === 'garland') {
    // Draped flower garland strand across the subject area
    pushArc(13, (t) => ({
      nx: 0.14 + t * 0.72,
      ny: 0.44 + Math.sin(t * Math.PI) * 0.18 + (t - 0.5) * 0.08,
      scale: 0.72 + Math.sin(t * Math.PI) * 0.42,
    }));
  }

  return anchors;
}

export function EmbroideryBorder({
  placement = 'side-bottom',
  palette = 'rose',
  density = 1,
  seed = 1,
  orientation = 'portrait',
  className = '',
}) {
  const colors = PALETTES[palette] || PALETTES.rose;
  const vb = VIEWBOX_BY_ORIENTATION[orientation] || VIEWBOX_BY_ORIENTATION.portrait;

  const elements = useMemo(() => {
    const rand = mulberry32(hashSeed(`${seed}-${placement}-${palette}-${orientation}`));
    const anchors = buildAnchorPoints(placement, density, rand);
    const leaves = [];
    const knots = [];

    anchors.forEach((anchor, idx) => {
      const cx = anchor.nx * vb.w;
      const cy = anchor.ny * vb.h;

      // 1-2 stitched leaves around each cluster
      const leafCount = idx % 2 === 0 ? 2 : 1;
      for (let l = 0; l < leafCount; l += 1) {
        const angle = rand() * 360;
        const dist = 5 + rand() * 7;
        const lx = cx + Math.cos((angle * Math.PI) / 180) * dist;
        const ly = cy + Math.sin((angle * Math.PI) / 180) * dist;
        const leafLen = (7 + rand() * 5) * anchor.scale;
        const leafColor = colors.leaves[Math.floor(rand() * colors.leaves.length)];
        leaves.push({
          key: `leaf-${idx}-${l}`,
          lx,
          ly,
          angle,
          leafLen,
          leafColor,
        });
      }

      // 3-6 raised French-knot stitches per cluster
      const knotCount = 3 + Math.floor(rand() * 4);
      for (let k = 0; k < knotCount; k += 1) {
        const isMainRose = k === 0;
        const r = (isMainRose ? 4.2 + rand() * 2.1 : 2.0 + rand() * 2.1) * anchor.scale;
        const offsetAngle = rand() * Math.PI * 2;
        const offsetDist = isMainRose ? 0 : 2.5 + rand() * 5.8;
        const kx = cx + Math.cos(offsetAngle) * offsetDist;
        const ky = cy + Math.sin(offsetAngle) * offsetDist;
        const baseColor = colors.blooms[Math.floor(rand() * colors.blooms.length)];
        const highlightColor =
          colors.highlights[Math.floor(rand() * colors.highlights.length)];

        knots.push({
          key: `knot-${idx}-${k}`,
          kx,
          ky,
          r,
          baseColor,
          highlightColor,
          isMainRose,
        });
      }
    });

    return { leaves, knots, anchors };
  }, [placement, palette, density, seed, orientation, vb.w, vb.h, colors]);

  // Connect nearby anchors with a subtle stitched green vine path
  const stemPath = useMemo(() => {
    if (elements.anchors.length < 2) return '';
    return elements.anchors
      .map((pt, i) => {
        const x = (pt.nx * vb.w).toFixed(1);
        const y = (pt.ny * vb.h).toFixed(1);
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  }, [elements.anchors, vb.w, vb.h]);

  return (
    <svg
      viewBox={`0 0 ${vb.w} ${vb.h}`}
      className={`pointer-events-none select-none ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle connecting vine stem */}
      {stemPath && (
        <path
          d={stemPath}
          stroke={colors.stems}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.55"
        />
      )}

      {/* Embroidered satin-stitch leaves */}
      {elements.leaves.map((leaf) => (
        <g
          key={leaf.key}
          transform={`translate(${leaf.lx.toFixed(1)} ${leaf.ly.toFixed(1)}) rotate(${leaf.angle.toFixed(1)})`}
        >
          <path
            d={`M 0 0 Q ${(leaf.leafLen * 0.5).toFixed(1)} ${(-leaf.leafLen * 0.34).toFixed(1)} ${leaf.leafLen.toFixed(1)} 0 Q ${(leaf.leafLen * 0.5).toFixed(1)} ${(leaf.leafLen * 0.34).toFixed(1)} 0 0 Z`}
            fill={leaf.leafColor}
            fillOpacity="0.92"
            stroke="rgba(30, 20, 18, 0.22)"
            strokeWidth="0.45"
          />
          <line
            x1="1"
            y1="0"
            x2={(leaf.leafLen * 0.78).toFixed(1)}
            y2="0"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.55"
            strokeLinecap="round"
          />
        </g>
      ))}

      {/* Raised 3D French-knot blooms */}
      {elements.knots.map((k) => (
        <g key={k.key}>
          {/* Soft drop shadow underneath raised thread */}
          <circle
            cx={(k.kx + 0.8).toFixed(1)}
            cy={(k.ky + 1.0).toFixed(1)}
            r={k.r.toFixed(2)}
            fill="rgba(35, 14, 20, 0.28)"
          />
          {/* Main knotted thread body */}
          <circle
            cx={k.kx.toFixed(1)}
            cy={k.ky.toFixed(1)}
            r={k.r.toFixed(2)}
            fill={k.baseColor}
            stroke="rgba(45, 20, 26, 0.25)"
            strokeWidth="0.5"
          />
          {/* Inner coiled stitch ring for rose texture */}
          {k.isMainRose && (
            <circle
              cx={(k.kx - k.r * 0.12).toFixed(1)}
              cy={(k.ky - k.r * 0.12).toFixed(1)}
              r={(k.r * 0.58).toFixed(2)}
              fill="none"
              stroke={k.highlightColor}
              strokeOpacity="0.55"
              strokeWidth="0.8"
              strokeDasharray={`${(k.r * 0.9).toFixed(1)} ${(k.r * 0.45).toFixed(1)}`}
            />
          )}
          {/* Specular thread highlight */}
          <circle
            cx={(k.kx - k.r * 0.32).toFixed(1)}
            cy={(k.ky - k.r * 0.32).toFixed(1)}
            r={(k.r * 0.26).toFixed(2)}
            fill={k.highlightColor}
            fillOpacity="0.72"
          />
        </g>
      ))}
    </svg>
  );
}
