import React from "react";

export function OffAirLogo({
  className = "",
  imageClassName = "",
}: {
  className?: string;
  imageClassName?: string;
}) {
  return (
    <span data-airpay-logo="official" className={["inline-flex items-center justify-center", className].join(" ")}>
      <img
        src="/brand/airpay-logo.png"
        alt="OffAir"
        className={["block h-full w-full object-contain", imageClassName].join(" ")}
      />
    </span>
  );
}
