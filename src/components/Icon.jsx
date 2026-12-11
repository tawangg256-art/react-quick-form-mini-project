const ICON_PATHS = {
  film: 'M4 3h16v18H4zM8 3v18M16 3v18M4 12h16M4 7.5h4M4 16.5h4M16 7.5h4M16 16.5h4',
  reset: 'M20 11a8 8 0 0 0-14-5L4 8M4 3v5h5M4 13a8 8 0 0 0 14 5l2-2M20 21v-5h-5',
  send: 'M21 3 3 10l7 4 4 7zM10 14 21 3',
  check: 'M21 12a9 9 0 1 1-5-8M8 11l4 4 9-10',
}

export default function Icon({ name }) {
  return (
    <svg
      className="size-[1.1em] shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}
