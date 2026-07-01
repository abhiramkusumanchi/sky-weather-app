import { useState, useEffect, useCallback, useRef } from 'react'
import SearchBar from './components/SearchBar'
import WeatherDisplay from './components/WeatherDisplay'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import ThemeToggle from './components/ThemeToggle'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const RATE_LIMIT_MS = 1000 // minimum ms between API calls

function getWeatherCategory(conditionId) {
  if (conditionId >= 200 && conditionId < 300) return 'thunderstorm'
  if (conditionId >= 300 && conditionId < 600) return 'rain'
  if (conditionId >= 600 && conditionId < 700) return 'snow'
  if (conditionId >= 700 && conditionId < 800) return 'mist'
  if (conditionId === 800) return 'clear'
  if (conditionId > 800) return 'clouds'
  return 'clear'
}

export default function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('skyheaven-theme') || 'dark')
  const [geoLoading, setGeoLoading] = useState(false)
  const lastCallRef = useRef(0)

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('skyheaven-theme', theme)
  }, [theme])

  const fetchWeather = useCallback(async (url) => {
    const now = Date.now()
    const elapsed = now - lastCallRef.current
    if (elapsed < RATE_LIMIT_MS) {
      await new Promise(r => setTimeout(r, RATE_LIMIT_MS - elapsed))
    }
    lastCallRef.current = Date.now()

    const res = await fetch(url)
    if (!res.ok) {
      if (res.status === 401) throw new Error('Invalid API key. Please check your .env file.')
      if (res.status === 404) throw new Error('City not found. Try a different search.')
      throw new Error(`Weather fetch failed (${res.status})`)
    }
    return res.json()
  }, [])

  const searchCity = useCallback(async (city) => {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
      )
      setWeather({ ...data, category: getWeatherCategory(data.weather[0].id) })
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }, [fetchWeather])

  const fetchByCoords = useCallback(async (lat, lon) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      )
      setWeather({ ...data, category: getWeatherCategory(data.weather[0].id) })
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }, [fetchWeather])

  const handleGeolocate = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.')
      return
    }
    setGeoLoading(true)
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setGeoLoading(false)
        fetchByCoords(coords.latitude, coords.longitude)
      },
      () => {
        setGeoLoading(false)
        setError('Location access denied. Please search manually.')
      }
    )
  }, [fetchByCoords])

  // Auto-geolocate on first load
  useEffect(() => {
    handleGeolocate()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const weatherCategory = weather?.category || 'clear'

  return (
    <div className={`app app--${weatherCategory}`}>
      <div className="app__backdrop" />

      <header className="app__header">
        <div className="app__logo">
          <span className="app__logo-icon">🌤</span>
          <span className="app__logo-text">SkyHeaven</span>
        </div>
        <ThemeToggle theme={theme} onToggle={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} />
      </header>

      <main className="app__main">
        <SearchBar
          onSearch={searchCity}
          onGeolocate={handleGeolocate}
          geoLoading={geoLoading}
        />

        {loading && <LoadingSpinner />}
        {error && !loading && <ErrorMessage message={error} />}
        {weather && !loading && !error && <WeatherDisplay weather={weather} />}

        {!weather && !loading && !error && (
          <div className="app__welcome">
            <p>Search for a city or use your location to get started</p>
          </div>
        )}
      </main>
    </div>
  )
}
