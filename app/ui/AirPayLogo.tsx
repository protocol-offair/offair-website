import React from "react";

export function AirPayLogo({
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
        alt="AirPay"
        className={["block h-full w-full object-contain", imageClassName].join(" ")}
      />
    </span>
  );
}
