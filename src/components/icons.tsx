import type { SVGProps } from 'react';

export function CineSageLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M9 18V15" />
      <path d="M15 18V15" />
      <path d="M9 15H15" />
      <path d="M8 12h8" />
      <path d="M12 21c-3.87 0-7-3.13-7-7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1c0 3.87-3.13 7-7 7z" />
      <path d="M12 5c-1.66 0-3 1.34-3 3h6c0-1.66-1.34-3-3-3z" />
      <circle cx="9" cy="8" r="1" />
      <circle cx="15" cy="8" r="1" />
      <path d="M12 2v1" />
      <path d="M18.36 3.64l-.7 .7" />
      <path d="M5.64 3.64l.7.7" />
    </svg>
  );
}
