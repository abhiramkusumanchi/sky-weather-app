import WeatherIcon from './WeatherIcon'

function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <span className="stat-card__icon">{icon}</span>
      <span className="stat-card__value">{value}</span>
      <span className="stat-card__label">{label}</span>
    </div>
  )
}

function getWindDir(deg) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

export default function WeatherDisplay({ weather }) {
  const { name, sys, main, wind, weather: conditions, visibility, category } = weather

  const temp = Math.round(main.temp)
  const feelsLike = Math.round(main.feels_like)
  const conditionLabel = conditions[0].description
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

  const localTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="weather-display">
      <div className="weather-display__top">
        <div className="weather-display__icon-wrap">
          <WeatherIcon category={category} />
        </div>

        <div className="weather-display__info">
          <div className="weather-display__location">
            <span className="weather-display__city">{name}</span>
            <span className="weather-display__country">{sys.country}</span>
          </div>
          <div className="weather-display__temp">{temp}°C</div>
          <div className="weather-display__condition">{conditionLabel}</div>
          <div className="weather-display__feels">Feels like {feelsLike}°C · {localTime}</div>
        </div>
      </div>

      <div className="weather-display__stats">
        <StatCard label="Humidity" value={`${main.humidity}%`} icon="💧" />
        <StatCard
          label="Wind"
          value={`${Math.round(wind.speed * 3.6)} km/h ${getWindDir(wind.deg)}`}
          icon="💨"
        />
        <StatCard label="Pressure" value={`${main.pressure} hPa`} icon="🌡" />
        <StatCard
          label="Visibility"
          value={visibility ? `${(visibility / 1000).toFixed(1)} km` : 'N/A'}
          icon="👁"
        />
        <StatCard label="Min / Max" value={`${Math.round(main.temp_min)}° / ${Math.round(main.temp_max)}°`} icon="🌡" />
        <StatCard label="Cloud Cover" value={`${weather.clouds?.all ?? 0}%`} icon="☁️" />
      </div>
    </div>
  )
}
