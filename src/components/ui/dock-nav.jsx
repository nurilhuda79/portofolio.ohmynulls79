import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const DOCK_EASE = [0.16, 1, 0.3, 1];
const DOCK_DURATION = 0.45;

const DOCK_WIDTH = {
  base: '4.25rem',
  far: '5.25rem',
  close: '6.25rem',
  active: '7.25rem',
};

const dockNavVariants = cva('w-full select-none', {
  variants: {
    align: {
      center: 'flex justify-center',
      start: 'flex justify-start',
      end: 'flex justify-end',
    },
  },
  defaultVariants: {
    align: 'center',
  },
});

const dockNavListVariants = cva(
  'mb-0 flex list-none flex-row items-end justify-center p-2 rounded-2xl md:rounded-3xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-visible max-w-full [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden',
  {
    variants: {
      align: {
        center: 'justify-center',
        start: 'justify-start',
        end: 'justify-end',
      },
    },
    defaultVariants: {
      align: 'center',
    },
  }
);

const dockNavItemVariants = cva(
  'relative flex items-center justify-center cursor-pointer transition-transform'
);

const dockNavLinkVariants = cva(
  'relative z-[1] flex h-full w-full items-center justify-center p-2'
);

const dockNavIconVariants = cva(
  'h-full w-full object-contain rounded-xl p-1 transition-transform drop-shadow-md flex items-center justify-center'
);

const dockNavTooltipVariants = cva(
  'pointer-events-none absolute -top-10 z-20 whitespace-nowrap rounded-md bg-neutral-900/95 border border-white/15 px-2.5 py-1 font-mono text-xs font-semibold text-white shadow-xl backdrop-blur-md'
);

function getItemWidth(index, hoveredIndex) {
  if (hoveredIndex === null) {
    return DOCK_WIDTH.base;
  }

  const distance = Math.abs(index - hoveredIndex);

  if (distance === 0) {
    return DOCK_WIDTH.active;
  }

  if (distance === 1) {
    return DOCK_WIDTH.close;
  }

  if (distance === 2) {
    return DOCK_WIDTH.far;
  }

  return DOCK_WIDTH.base;
}

function DockNavItemIcon({ alt, icon, iconSrc, label }) {
  if (icon) {
    return <span className={dockNavIconVariants()}>{icon}</span>;
  }

  if (iconSrc) {
    return (
      <img
        alt={alt ?? label}
        className={dockNavIconVariants()}
        src={iconSrc}
        loading="lazy"
        draggable={false}
      />
    );
  }

  return null;
}

export function DockNav({
  align = 'center',
  className,
  duration = DOCK_DURATION,
  items = [],
  ...props
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        duration,
        ease: DOCK_EASE,
      };

  return (
    <nav className={cn(dockNavVariants({ align, className }))} aria-label="Software dan toolkit" {...props}>
      {/* Mobile / Touch Grid: prevents horizontal clipping and shows labels directly without hover */}
      <ul className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 w-full max-w-md mx-auto md:hidden list-none p-3 rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl shadow-2xl shadow-black/50">
        {items.map((item, index) => {
          const itemKey = `mobile-${item.label}-${item.href ?? index}`;
          const cardContent = (
            <div className="flex flex-col items-center justify-center gap-1.5 w-full py-2 px-1 rounded-xl bg-white/[0.04] border border-white/10 active:scale-95 transition-transform min-h-[72px]">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden p-1">
                <DockNavItemIcon
                  alt={item.alt}
                  icon={item.icon}
                  iconSrc={item.iconSrc}
                  label={item.label}
                />
              </div>
              <span className="font-mono text-[10px] text-white/80 leading-tight truncate max-w-full px-1">
                {item.label}
              </span>
            </div>
          );

          return (
            <li key={itemKey} className="min-w-0">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full select-none"
                  title={`Buka ${item.label}`}
                >
                  {cardContent}
                </a>
              ) : (
                cardContent
              )}
            </li>
          );
        })}
      </ul>

      {/* Desktop Magnifying Dock */}
      <ul className={cn(dockNavListVariants({ align }), 'hidden md:flex')}>
        {items.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const itemKey = `${item.label}-${item.href ?? index}`;

          return (
            <motion.li
              animate={{ width: getItemWidth(index, hoveredIndex) }}
              className={dockNavItemVariants()}
              initial={false}
              key={itemKey}
              onMouseEnter={() => {
                setHoveredIndex(index);
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
              }}
              transition={transition}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(dockNavLinkVariants(), "cursor-pointer select-none")}
                  title={`Buka ${item.label}`}
                >
                  <div className="flex flex-col items-center justify-center group pointer-events-none">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/30 transition-all duration-300 shadow-sm overflow-hidden p-1.5">
                      <DockNavItemIcon
                        alt={item.alt}
                        icon={item.icon}
                        iconSrc={item.iconSrc}
                        label={item.label}
                      />
                    </div>
                  </div>
                </a>
              ) : (
                <div
                  className={cn(dockNavLinkVariants(), "cursor-default select-none")}
                >
                  <div className="flex flex-col items-center justify-center group pointer-events-none">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-white/30 transition-all duration-300 shadow-sm overflow-hidden p-1.5">
                      <DockNavItemIcon
                        alt={item.alt}
                        icon={item.icon}
                        iconSrc={item.iconSrc}
                        label={item.label}
                      />
                    </div>
                  </div>
                </div>
              )}
              <motion.div
                animate={{
                  opacity: isHovered ? 1 : 0,
                  y: isHovered ? -4 : 4,
                  scale: isHovered ? 1 : 0.95,
                }}
                className={dockNavTooltipVariants()}
                initial={false}
                transition={transition}
              >
                <div>{item.label}</div>
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );
}

export {
  dockNavIconVariants,
  dockNavItemVariants,
  dockNavLinkVariants,
  dockNavListVariants,
  dockNavTooltipVariants,
  dockNavVariants,
};

export default DockNav;
