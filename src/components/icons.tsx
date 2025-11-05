import type { SVGProps } from "react";

export function BaseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="12" cy="12" r="10" fill="#2E90FA" />
    </svg>
  );
}

export function ArbitrumIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12.22 18.26L7.5 12.52L12.22 6.78L14.34 8.52L11.24 12.02L16.48 12.04L16.5 13.04L11.22 13.02L14.34 15.96L12.22 18.26Z"
        fill="#2E90FA"
      />
    </svg>
  );
}
