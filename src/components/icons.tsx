type P = { className?: string };

export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <path
      d="M4.5 11.5 11.5 4.5M11.5 4.5H5.75M11.5 4.5v5.75"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ArrowDown = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <path
      d="M8 3v10M8 13l-4-4M8 13l4-4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GitHubIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
  </svg>
);

export const LinkedInIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
    <path d="M3.4 4.6a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8ZM2.2 5.7h2.4V14H2.2V5.7Zm4.1 0h2.3v1.14h.03c.32-.6 1.1-1.24 2.27-1.24 2.43 0 2.88 1.56 2.88 3.6V14h-2.4V9.68c0-1.03-.02-2.36-1.45-2.36-1.45 0-1.67 1.12-1.67 2.28V14H6.3V5.7Z" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <rect
      x="1.75"
      y="3.25"
      width="12.5"
      height="9.5"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path
      d="m2.5 5 5.5 3.75L13.5 5"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <path
      d="M5.2 2.5 6.4 5 5.2 6.4c.6 1.3 1.6 2.4 3 3.1L9.6 8.3l2.5 1.2v2.4c0 .6-.5 1.1-1.1 1a10.4 10.4 0 0 1-8.9-8.9c-.1-.6.4-1.1 1-1.1h2.1Z"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
);

export const StarIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
    <path d="m8 1.8 1.86 3.9 4.14.6-3 3.02.71 4.28L8 11.58 4.29 13.6 5 9.32l-3-3.02 4.14-.6L8 1.8Z" />
  </svg>
);

export const DownloadIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <path
      d="M8 2.5v7.5m0 0L5.2 7.2M8 10l2.8-2.8M3 12.2h10"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AndroidIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
    <path d="M11.1 3.3 12 1.9a.24.24 0 0 0-.08-.33.24.24 0 0 0-.33.08l-.92 1.44A5.9 5.9 0 0 0 8 2.6c-.95 0-1.85.17-2.67.49L4.41 1.65a.24.24 0 0 0-.33-.08.24.24 0 0 0-.08.33l.9 1.4C3.24 4.24 2.2 5.75 2 7.5h12c-.2-1.75-1.24-3.26-2.9-4.2ZM5.2 6a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Zm5.6 0a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2ZM2 8.4v4.05c0 .6.48 1.05 1.05 1.05h.4v2a1 1 0 0 0 2 0v-2h5.1v2a1 1 0 0 0 2 0v-2h.4c.57 0 1.05-.46 1.05-1.05V8.4H2Z" />
  </svg>
);

export const AppleIcon = ({ className }: P) => (
  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className={className}>
    <path d="M11.18 8.42c-.02-1.7 1.39-2.51 1.45-2.55-.79-1.16-2.02-1.32-2.46-1.34-1.05-.11-2.05.62-2.58.62-.53 0-1.35-.6-2.22-.59-1.14.02-2.19.66-2.78 1.68-1.18 2.06-.3 5.11.85 6.78.56.82 1.23 1.74 2.11 1.7.85-.03 1.17-.55 2.19-.55 1.02 0 1.31.55 2.21.53.91-.02 1.49-.83 2.05-1.65.65-.95.91-1.87.93-1.92-.02-.01-1.78-.69-1.8-2.71ZM9.5 3.4c.47-.57.79-1.36.7-2.15-.68.03-1.5.45-1.98 1.02-.43.5-.81 1.31-.71 2.08.76.06 1.53-.39 1.99-.95Z" />
  </svg>
);
