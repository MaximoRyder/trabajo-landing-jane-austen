import type { SVGProps } from 'react';

export function QuillIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 19l-6-6 6-6" />
      <path d="M20 5l-6 6 6 6" />
      <path d="M14 19l-4-14" />
    </svg>
  );
}

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        <path d="M12 2a10 10 0 1 0 10 10H12V2z"/>
        <path d="M12.5 2.04a8 8 0 0 0-7.45 11.91L12 14.5V2.5a10 10 0 0 1 .5-.04z"/>
    </svg>
  );
}
