interface IconProps {
  name: string
  size?: number
}

export const PlaygroundIcon: React.FC<IconProps> = ({ name, size = 24 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {name === 'badge' && (
      <>
        <path d="M9 3h6l1 4H8l1-4Z" />
        <rect x="4" y="7" width="16" height="14" rx="2" />
        <circle cx="9" cy="12" r="2" />
        <path d="M6 17c.7-1.5 1.7-2 3-2s2.3.5 3 2m2-5h3m-3 3h3" />
      </>
    )}
    {name === 'grid' && (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <path d="M17.5 14v7m-3.5-3.5h7" />
      </>
    )}
    {name === 'terminal' && (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="m7 9 3 3-3 3m6 0h4M3 7h18" />
      </>
    )}
    {name === 'image' && (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8" cy="9" r="1.5" />
        <path d="m3 17 5-5 4 4 3-3 6 6" />
      </>
    )}
    {name === 'sparkles' && (
      <>
        <path d="m12 3 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
        <path d="m19 15 1 2.5L22.5 19 20 20l-1 2.5L18 20l-2.5-1L18 17.5l1-2.5ZM5 3v3M3.5 4.5h3" />
      </>
    )}
    {name === 'game' && (
      <>
        <path d="M8 8h8a5 5 0 0 1 4.6 7l-1.2 3a2 2 0 0 1-3.2.7L14 16h-4l-2.2 2.7a2 2 0 0 1-3.2-.7l-1.2-3A5 5 0 0 1 8 8Z" />
        <path d="M7 11v4m-2-2h4m6-1h.01m2 2h.01M9 8l1-3h4l1 3" />
      </>
    )}
    {name === 'search' && (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    )}
    {name === 'arrow' && <path d="M4 12h16m-6-6 6 6-6 6" />}
    {name === 'back' && <path d="M20 12H4m6-6-6 6 6 6" />}
    {name === 'external' && (
      <>
        <path d="M14 4h6v6m0-6-9 9" />
        <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
      </>
    )}
    {name === 'check' && <path d="m5 12 4 4L19 6" />}
    {name === 'play' && <path d="m8 5 11 7-11 7V5Z" />}
    {name === 'pause' && <path d="M8 5v14M16 5v14" />}
    {name === 'next' && <path d="m8 5 8 7-8 7m9-14v14" />}
    {name === 'reset' && (
      <>
        <path d="M4 10a8 8 0 1 1 1 7M4 4v6h6" />
      </>
    )}
    {name === 'people' && (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2" />
      </>
    )}
    {name === 'mic' && (
      <>
        <rect x="9" y="3" width="6" height="12" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0m-7 4v6m-4 0h8" />
      </>
    )}
    {name === 'mountain' && (
      <>
        <path d="m2 20 7-12 5 7 3-5 5 10H2Z" />
        <path d="m7 11 2 2 2-2" />
      </>
    )}
    {name === 'music' && (
      <>
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </>
    )}
    {name === 'coffee' && (
      <>
        <path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Zm13 2h1a3 3 0 0 1 0 6h-1M7 3v2m4-2v2m4-2v2" />
      </>
    )}
    {name === 'book' && (
      <>
        <path d="M12 5v16M4 3h5a3 3 0 0 1 3 2 3 3 0 0 1 3-2h5v16h-5a3 3 0 0 0-3 2 3 3 0 0 0-3-2H4V3Z" />
      </>
    )}
    {name === 'close' && <path d="m6 6 12 12M18 6 6 18" />}
    {name === 'sun' && (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    )}
  </svg>
)
