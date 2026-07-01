// Animated SVG weather icons for each condition category

function SunIcon() {
  return (
    <svg className="weather-icon weather-icon--sun" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle className="sun-core" cx="60" cy="60" r="22" fill="#FFD700" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <line
          key={i}
          className="sun-ray"
          x1="60" y1="60"
          x2={60 + 38 * Math.cos((deg * Math.PI) / 180)}
          y2={60 + 38 * Math.sin((deg * Math.PI) / 180)}
          stroke="#FFD700"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ transformOrigin: '60px 60px', animationDelay: `${i * 0.1}s` }}
        />
      ))}
    </svg>
  )
}

function CloudIcon() {
  return (
    <svg className="weather-icon weather-icon--cloud" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
      <g className="cloud-float">
        <ellipse cx="72" cy="50" rx="38" ry="22" fill="var(--cloud-color)" />
        <ellipse cx="50" cy="55" rx="28" ry="18" fill="var(--cloud-color)" />
        <ellipse cx="60" cy="38" rx="22" ry="18" fill="var(--cloud-color)" />
      </g>
    </svg>
  )
}

function RainIcon() {
  return (
    <svg className="weather-icon weather-icon--rain" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <g className="cloud-float">
        <ellipse cx="72" cy="38" rx="35" ry="20" fill="var(--cloud-color)" />
        <ellipse cx="50" cy="43" rx="26" ry="17" fill="var(--cloud-color)" />
        <ellipse cx="60" cy="28" rx="20" ry="16" fill="var(--cloud-color)" />
      </g>
      {[30, 50, 70, 90, 40, 60, 80].map((x, i) => (
        <line
          key={i}
          className="raindrop"
          x1={x} y1="62"
          x2={x - 5} y2="78"
          stroke="#6fa8d6"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </svg>
  )
}

function SnowIcon() {
  return (
    <svg className="weather-icon weather-icon--snow" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <g className="cloud-float">
        <ellipse cx="72" cy="36" rx="35" ry="20" fill="var(--cloud-color)" />
        <ellipse cx="50" cy="41" rx="26" ry="17" fill="var(--cloud-color)" />
        <ellipse cx="60" cy="26" rx="20" ry="16" fill="var(--cloud-color)" />
      </g>
      {[30, 50, 70, 90, 40, 60, 80].map((x, i) => (
        <text
          key={i}
          className="snowflake"
          x={x} y="72"
          fontSize="14"
          fill="#a8d4f5"
          textAnchor="middle"
          style={{ animationDelay: `${i * 0.2}s` }}
        >❄</text>
      ))}
    </svg>
  )
}

function ThunderstormIcon() {
  return (
    <svg className="weather-icon weather-icon--thunder" viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
      <g className="cloud-float">
        <ellipse cx="72" cy="36" rx="35" ry="20" fill="#5a5a7a" />
        <ellipse cx="50" cy="41" rx="26" ry="17" fill="#5a5a7a" />
        <ellipse cx="60" cy="26" rx="20" ry="16" fill="#5a5a7a" />
      </g>
      <polyline
        className="lightning"
        points="65,54 55,72 63,72 53,90"
        fill="none"
        stroke="#FFE033"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MistIcon() {
  return (
    <svg className="weather-icon weather-icon--mist" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
      {[20, 35, 50, 65].map((y, i) => (
        <line
          key={i}
          className="mist-line"
          x1="10" y1={y}
          x2="110" y2={y}
          stroke="var(--mist-color)"
          strokeWidth="5"
          strokeLinecap="round"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </svg>
  )
}

const ICONS = {
  clear: SunIcon,
  clouds: CloudIcon,
  rain: RainIcon,
  snow: SnowIcon,
  thunderstorm: ThunderstormIcon,
  mist: MistIcon,
}

export default function WeatherIcon({ category }) {
  const Icon = ICONS[category] || ICONS.clear
  return <Icon />
}
