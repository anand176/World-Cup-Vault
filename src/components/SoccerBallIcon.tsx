export default function SoccerBallIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.4" />
      <path
        d="M12 7l3.5 2.5-1.3 4.1H9.8L8.5 9.5 12 7z"
        fill="white"
      />
      <path
        d="M12 7V3.5M15.5 9.5l3.3-1M13.7 13.6l2 3.3M10.3 13.6l-2 3.3M8.5 9.5l-3.3-1"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
