import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'
import { useCurrentWeather, useCurrentWeatherByLocation } from '@/shared/hooks/useWeather'
import { WeatherCard } from '@/entities/weather/ui/WeatherCard'
import { CitySearch } from '@/features/search/ui/CitySearch'
import { LoadingCard } from '@/shared/ui/LoadingSpinner'
import { ErrorMessage } from '@/shared/ui/ErrorMessage'
import { Button } from '@/shared/ui/Button'
import { storage, STORAGE_KEYS } from '@/shared/lib/storage'

export function HomePage() {
  const [searchCity, setSearchCity] = useState('')
  const [useLocation, setUseLocation] = useState(false)
  
  // Load default city from storage
  useEffect(() => {
    const defaultCity = storage.get(STORAGE_KEYS.DEFAULT_CITY)
    if (defaultCity && !searchCity) {
      setSearchCity(defaultCity)
    }
  }, [])

  const locationWeatherQuery = useCurrentWeatherByLocation()
  const cityWeatherQuery = useCurrentWeather(searchCity)

  const handleCitySearch = (city) => {
    setSearchCity(city)
    setUseLocation(false)
  }

  const handleUseLocation = async () => {
    try {
      setUseLocation(true)
      setSearchCity('')
      
      // Show loading state immediately
      console.log('Joylashuv aniqlanmoqda...')
      
      // Check if geolocation is supported
      if (!navigator.geolocation) {
        throw new Error('Bu brauzer geolokatsiyani qo\'llab-quvvatlamaydi.')
      }
      
      // Request location permission if not already granted
      if ('permissions' in navigator) {
        const permission = await navigator.permissions.query({name: 'geolocation'})
        if (permission.state === 'denied') {
          throw new Error('Joylashuv ruxsati rad etildi. Brauzer sozlamalarida joylashuv ruxsatini yoqing.')
        }
      }
      
    } catch (error) {
      console.error('Joylashuv xatoligi:', error)
      // Don't set useLocation to true if there's an error
      setUseLocation(false)
      // You could show a toast notification here
    }
  }

  const getCurrentWeatherData = () => {
    if (useLocation) {
      return {
        data: locationWeatherQuery.data,
        isLoading: locationWeatherQuery.isLoading,
        error: locationWeatherQuery.error,
        refetch: locationWeatherQuery.refetch
      }
    } else {
      return {
        data: cityWeatherQuery.data,
        isLoading: cityWeatherQuery.isLoading,
        error: cityWeatherQuery.error,
        refetch: cityWeatherQuery.refetch
      }
    }
  }

  const { data: weatherData, isLoading, error, refetch } = getCurrentWeatherData()

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Bugungi Ob-havo
        </h1>
        <p className="text-lg text-muted-foreground">
          Istalgan shahar yoki joylashuvingiz uchun ob-havo ma'lumotlarini oling
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto space-y-4"
      >
        <CitySearch 
          onSearch={handleCitySearch}
          placeholder="Shahar nomini kiriting (masalan: Toshkent, Samarqand)"
        />
        
        <div className="flex justify-center">
          <Button
            onClick={handleUseLocation}
            variant="outline"
            size="lg"
            disabled={isLoading && useLocation}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-sky-50 dark:from-blue-950 dark:to-sky-950 border-blue-200 dark:border-blue-800 hover:from-blue-100 hover:to-sky-100 dark:hover:from-blue-900 dark:hover:to-sky-900 transition-all duration-200"
          >
            <Navigation className={`h-5 w-5 ${isLoading && useLocation ? 'animate-pulse' : ''}`} />
            <span className="font-medium">
              {isLoading && useLocation ? 'Aniqlanmoqda...' : 'Mening Joylashuvim'}
            </span>
          </Button>
        </div>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        {isLoading && (
          <LoadingCard 
            title="Ob-havo ma'lumotlari yuklanmoqda..."
            description={useLocation ? "Joylashuvingiz aniqlanmoqda" : `${searchCity} qidirilmoqda`}
          />
        )}

        {error && (
          <ErrorMessage
            title="Ob-havo ma'lumotlarini olishda xatolik"
            message={error.response?.status === 401 ? "API kaliti noto'g'ri. Iltimos, .env faylida to'g'ri API kalitini kiriting." : error.message || "Shahar nomini tekshiring va qaytadan urinib ko'ring"}
            onRetry={refetch}
          />
        )}

        {weatherData && !isLoading && (
          <WeatherCard weather={weatherData} />
        )}

        {!weatherData && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Ob-havo Ilovasiga Xush Kelibsiz</h3>
            <p className="text-muted-foreground">
              Boshlash uchun shahar qidiring yoki joylashuvingizni ishlating
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
