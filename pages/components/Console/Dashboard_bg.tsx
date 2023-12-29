import React, { forwardRef } from "react";

const Dashboard_bg = forwardRef<
  SVGSVGElement,
  React.SVGProps<SVGSVGElement>
>(function Catalsyt(props) {
  return (
    <svg
      width="528"
      height="276"
      viewBox="0 0 588 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="-24.5"
        width="587"
        height="306.895"
        fill="url(#paint0_linear_150_251)"
        stroke="#27272A"
      />
      <defs>
        <linearGradient
          id="paint0_linear_150_251"
          x1="626.5"
          y1="-74.5"
          x2="528.779"
          y2="7.38269"
          gradientUnits="userSpaceOnUse"
        >
          <stop stop-color="#09090B" stop-opacity="0" />
          <stop offset="1" stop-color="#010101" />
          <stop offset="1" stop-color="#010101" />
        </linearGradient>
      </defs>
    </svg>
  );
});

export default Dashboard_bg