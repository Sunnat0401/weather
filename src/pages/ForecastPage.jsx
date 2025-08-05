import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Navigation } from 'lucide-react'
import { useForecast, useForecastByLocation } from '@/shared/hooks/useWeather'
import { ForecastCard } from '@/entities/weather/ui/ForecastCard'
import { CitySearch } from '@/features/search/ui/CitySearch'
import { LoadingCard } from '@/shared/ui/LoadingSpinner'
import { ErrorMessage } from '@/shared/ui/ErrorMessage'
import { Button } from '@/shared/ui/Button'
import { storage, STORAGE_KEYS } from '@/shared/lib/storage'

export function ForecastPage() {
  const [searchCity, setSearchCity] = useState('')
  const [useLocation, setUseLocation] = useState(false)
  
  // Load default city from storage
  useEffect(() => {
    const defaultCity = storage.get(STORAGE_KEYS.DEFAULT_CITY)
    if (defaultCity && !searchCity) {
      setSearchCity(defaultCity)
    }
  }, [])

  const locationForecastQuery = useForecastByLocation()
  const cityForecastQuery = useForecast(searchCity)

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

  const getCurrentForecastData = () => {
    if (useLocation) {
      return {
        data: locationForecastQuery.data,
        isLoading: locationForecastQuery.isLoading,
        error: locationForecastQuery.error,
        refetch: locationForecastQuery.refetch
      }
    } else {
      return {
        data: cityForecastQuery.data,
        isLoading: cityForecastQuery.isLoading,
        error: cityForecastQuery.error,
        refetch: cityForecastQuery.refetch
      }
    }
  }

  const { data: forecastData, isLoading, error, refetch } = getCurrentForecastData()

  // Group forecast data by day (take one forecast per day)
  const getDailyForecasts = (forecasts) => {
    if (!forecasts) return []
    
    const dailyForecasts = []
    const seenDates = new Set()
    
    for (const forecast of forecasts.list) {
      const date = new Date(forecast.dt * 1000).toDateString()
      if (!seenDates.has(date) && dailyForecasts.length < 7) {
        seenDates.add(date)
        dailyForecasts.push(forecast)
      }
    }
    
    return dailyForecasts
  }

  const dailyForecasts = getDailyForecasts(forecastData)

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          7 Kunlik Prognoz
        </h1>
        <p className="text-lg text-muted-foreground">
          Kelgusi hafta uchun kengaytirilgan ob-havo prognozi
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
          placeholder="Prognoz uchun shahar nomini kiriting"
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

      <div className="max-w-6xl mx-auto">
        {isLoading && (
          <LoadingCard 
            title="Prognoz yuklanmoqda..."
            description={useLocation ? "Joylashuvingiz uchun prognoz olinmoqda" : `${searchCity} uchun prognoz olinmoqda`}
          />
        )}

        {error && (
          <ErrorMessage
            title="Prognoz ma'lumotlarini olishda xatolik"
            message={error.response?.status === 401 ? "API kaliti noto'g'ri. Iltimos, .env faylida to'g'ri API kalitini kiriting." : error.message || "Shahar nomini tekshiring va qaytadan urinib ko'ring"}
            onRetry={refetch}
          />
        )}

        {dailyForecasts.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-semibold mb-2">
                {forecastData.city.name}, {forecastData.city.country}
              </h2>
              <p className="text-muted-foreground">
                7 kunlik ob-havo prognozi
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {dailyForecasts.map((forecast, index) => (
                <ForecastCard
                  key={forecast.dt}
                  forecast={forecast}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}

        {!forecastData && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Ob-havo Prognozini Oling</h3>
            <p className="text-muted-foreground">
              7 kunlik prognozni ko'rish uchun shahar qidiring yoki joylashuvingizni ishlating
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
