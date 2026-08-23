import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function AppleIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
      {...props}
    >
      <path d="M16.36 1.43c0 1.14-.44 2.23-1.23 3.04-.95.98-2.2 1.55-3.29 1.46-.13-1.09.42-2.25 1.19-3.03.87-.9 2.33-1.55 3.33-1.47Zm4.54 15.63c-.55 1.27-.81 1.84-1.52 2.96-.99 1.56-2.38 3.5-4.11 3.51-1.54.02-1.93-1-4.02-.99-2.09.01-2.52 1.01-4.06.99-1.73-.01-3.05-1.76-4.04-3.32C.37 15.87-.03 10.71 1.7 8.09c1.23-1.86 3.17-2.95 5-2.95 1.86 0 3.03 1.02 4.57 1.02 1.49 0 2.4-1.02 4.55-1.02 1.63 0 3.36.89 4.59 2.42-4.03 2.21-3.38 7.97.49 9.5Z" />
    </svg>
  );
}

export function WindowsIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
      {...props}
    >
      <path d="M3 5.1 10.4 4.09v7.24H3V5.1Zm8.6-1.17L21 2.65v8.68h-9.4V3.93ZM3 12.67h7.4v7.24L3 18.9v-6.23Zm8.6 0H21v8.68l-9.4-1.28v-7.4Z" />
    </svg>
  );
}

export function LinuxIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.75c-2.35 0-4.25 1.9-4.25 4.25v1.55c0 .78-.45 1.4-1.16 2.42-1.13 1.63-2.06 3.29-2.48 4.75-.32 1.13-.35 2.16.24 2.76.4.4.95.53 1.53.46.29.6.76 1.11 1.38 1.55C8.5 20.5 10.16 21 12 21s3.5-.5 4.74-1.51c.62-.44 1.09-.95 1.38-1.55.58.07 1.13-.06 1.53-.46.59-.6.56-1.63.24-2.76-.42-1.46-1.35-3.12-2.48-4.75-.71-1.02-1.16-1.64-1.16-2.42V6c0-2.35-1.9-4.25-4.25-4.25Zm-1.62 3.4c-.63 0-1.1.68-1.1 1.5s.47 1.5 1.1 1.5c.63 0 1.1-.68 1.1-1.5s-.47-1.5-1.1-1.5Zm3.24 0c-.63 0-1.1.68-1.1 1.5s.47 1.5 1.1 1.5c.63 0 1.1-.68 1.1-1.5s-.47-1.5-1.1-1.5ZM12 8.05c-1.05 0-1.9.58-1.9 1.3s.85 1.3 1.9 1.3 1.9-.58 1.9-1.3-.85-1.3-1.9-1.3Z"
      />
      <circle cx="10.55" cy="6.75" r=".5" />
      <circle cx="13.45" cy="6.75" r=".5" />
    </svg>
  );
}
