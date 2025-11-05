import React from "react";
import useSkin from "@/hooks/useSkin";

const Card = ({
  children,
  title,
  subtitle,
  headerslot,
  className = "custom-class",
  bodyClass = "p-6",
  noborder,
  titleClass = "custom-class",
  gradient = false, // nouvelle prop
}) => {
  const [skin] = useSkin();

  return (
    <div
      className={`
        card
        ${gradient ? 'bg-gradient-to-br from-blue-100 via-white to-cyan-100' : 'bg-white dark:bg-slate-800'}
        ${gradient ? 'rounded-3xl shadow-2xl' : 'rounded-md'}
        ${skin === "bordered"
          ? " border border-slate-200 dark:border-slate-700"
          : "shadow-base"
        }
        ${className}
      `}
    >
      {(title || subtitle) && (
        <header className={`card-header ${noborder ? "no-border" : ""}`}>
          <div>
            {title && <div className={`card-title ${titleClass}`}>{title}</div>}
            {subtitle && <div className="card-subtitle">{subtitle}</div>}
          </div>
          {headerslot && <div className="card-header-slot">{headerslot}</div>}
        </header>
      )}
      <main className={`card-body ${bodyClass}`}>{children}</main>
    </div>
  );
};

export default Card;
