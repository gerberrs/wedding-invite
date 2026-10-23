/** Two interlocking gold rings with a small stone. */
export function Rings({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E3C887" />
          <stop offset="0.5" stopColor="#B8934A" />
          <stop offset="1" stopColor="#8A6A2E" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="29" r="13" stroke="url(#gold)" strokeWidth="2.6" />
      <circle cx="40" cy="29" r="13" stroke="url(#gold)" strokeWidth="2.6" />
      <path d="M20 13.5l4-5 4 5-4 3.2z" fill="#F7F1E3" stroke="url(#gold)" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M24 16.7v-8.2M20 13.5h8" stroke="#C9AD6E" strokeWidth="0.6" />
    </svg>
  )
}
