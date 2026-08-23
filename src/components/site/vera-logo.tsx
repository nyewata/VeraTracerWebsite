import { useId } from "react";

const MARK_PATH =
  "m553.97 51.42q-0.46-4.2-1.65-8.14-0.21-0.7-0.44-1.38-0.45-1.36-0.99-2.68c-6.7-16.42-22.8-28.15-41.76-28.29l-17.82-0.13q0 0 0 0-0.03 1.95-0.08 3.9 0.02-1.83 0.04-3.66h-63.66-0.81-19.54q-1.13 0-2.25 0.05-2.25 0.11-4.43 0.43-2.18 0.33-4.29 0.85-4.22 1.06-8.09 2.87-0.96 0.45-1.9 0.94c-6.28 3.29-11.69 8.01-15.81 13.75q-1.24 1.72-2.31 3.55-1.08 1.84-1.99 3.78-1.25 2.68-2.15 5.54-0.48 1.52-0.86 3.1-0.41 1.7-0.7 3.45-0.05 0.33-0.1 0.67-0.31 2.06-0.43 4.18c-3.29 60-13.39 119.3-29.62 175.79q-0.7 2.46-1.42 4.91-2.48 8.44-5.14 16.8-1.51 4.72-3.07 9.4-4.12 12.33-8.64 24.43-2.34 6.32-4.78 12.56-2.85 7.22-5.83 14.34-2.65 6.37-5.42 12.67-1.95 4.45-3.97 8.85-6.03 13.22-12.55 26.07-0.01 0.01-0.01 0.01 0 0 0 0 0 0-0.01-0.01c-46.36-91.33-74.5-197.44-80.44-305.82-0.63-11.32-5.3-21.52-12.59-29.15-2.91-3.05-6.24-5.7-9.9-7.84q-2.75-1.61-5.72-2.83-1.98-0.81-4.05-1.43c-4.13-1.25-8.51-1.91-13.05-1.91h-19.54-0.81-63.66q0.02 1.83 0.04 3.66-0.05-1.95-0.08-3.9l-17.82 0.13c-12.15 0.09-23.14 4.94-31.22 12.73q-1.8 1.75-3.41 3.68-1 1.21-1.92 2.49-1.36 1.88-2.52 3.9-0.23 0.38-0.45 0.77-0.78 1.43-1.46 2.92-0.41 0.89-0.78 1.8c-1.57 3.84-2.62 7.93-3.08 12.2q-0.27 2.48-0.26 5.03 0.01 1.21 0.08 2.42c10.29 177.2 67.08 336.78 155.87 461.48q7.81 10.97 15.95 21.58 9.71 12.69 19.88 24.83 0 0 0 0 6.02 7.17 12.2 14.14 1.98 2.24 3.96 4.45 0.79 0.88 1.59 1.76 6.51 7.19 13.18 14.18 0.82 0.86 1.65 1.71 3.34 3.48 6.72 6.91c11.42 11.54 26.54 17.3 41.65 17.29 15.11 0.01 30.23-5.75 41.65-17.29q3.38-3.43 6.72-6.9 0.83-0.86 1.65-1.73 6.67-6.98 13.18-14.17 0.8-0.88 1.59-1.77 1.99-2.21 3.96-4.44 6.18-6.97 12.2-14.14 0 0 0 0 10.15-12.12 19.85-24.79 8.15-10.63 15.98-21.62c18.78-26.37 36.13-54.32 51.91-83.66q1.63-3.04 3.24-6.1 3.51-6.64 6.9-13.38 1.68-3.32 3.33-6.68 1.6-3.25 3.18-6.52 4.97-10.32 9.69-20.84 1.36-3.04 2.71-6.1c35.67-81.24 60.02-171.27 70.61-267.19q0.59-5.29 1.12-10.59 0.74-7.43 1.36-14.9 1.07-12.7 1.82-25.52 0.07-1.21 0.08-2.42 0.01-2.55-0.26-5.03z";

/**
 * The Vera mark. `gradient` paints it in the brand blue→indigo ramp;
 * otherwise it inherits `currentColor`, which is what the footer and any
 * single-colour placement want.
 */
export function VeraMark({
  className,
  gradient = false,
}: {
  className?: string;
  gradient?: boolean;
}) {
  const id = useId();
  const gradientId = `vera-mark-${id}`;

  return (
    <svg
      viewBox="0 0 561 638"
      fill={gradient ? `url(#${gradientId})` : "currentColor"}
      aria-hidden
      className={className}
    >
      {gradient && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0%" stopColor="#63A9FF" />
            <stop offset="45%" stopColor="#286CFF" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
      )}
      <path d={MARK_PATH} />
    </svg>
  );
}

/** Mark plus wordmark, used in the nav and footer. */
export function VeraLogo({
  className,
  markClassName = "h-[22px]",
  gradient = true,
  suffix,
}: {
  className?: string;
  markClassName?: string;
  gradient?: boolean;
  suffix?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <VeraMark gradient={gradient} className={`${markClassName} w-auto`} />
      <span className="font-heading font-semibold tracking-tight">
        VeraTracer
        {suffix && (
          <span className="ml-1.5 font-normal text-brand-muted">{suffix}</span>
        )}
      </span>
    </span>
  );
}
