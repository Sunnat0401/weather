import { useQuery } from '@tanstack/react-query'
import { getCurrentWeatherByCity, getForecastByCity, getCurrentWeatherByCoords, getForecastByCoords, getCurrentLocation } from '@/shared/api/weather'

export function useCurrentWeather(city) {
  return useQuery({
    queryKey: ['weather', 'current', city],
    queryFn: () => getCurrentWeatherByCity(city),
    enabled: !!city,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
  })
}

export function useCurrentWeatherByLocation() {
  return useQuery({
    queryKey: ['weather', 'current', 'location'],
    queryFn: async () => {
      console.log('Joylashuv bo\'yicha ob-havo ma\'lumotlari olinmoqda...')
      const location = await getCurrentLocation()
      console.log('Joylashuv olindi:', location)
      const weatherData = await getCurrentWeatherByCoords(location.lat, location.lon)
      console.log('Ob-havo ma\'lumotlari olindi:', weatherData)
      return weatherData
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      // Don't retry if it's a geolocation error
      if (error.message.includes('Joylashuv') || error.message.includes('geolocation')) {
        return false
      }
      return failureCount < 2
    },
    retryDelay: 1000,
  })
}

export function useForecast(city) {
  return useQuery({
    queryKey: ['weather', 'forecast', city],
    queryFn: () => getForecastByCity(city),
    enabled: !!city,
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: 2,
  })
}

export function useForecastByLocation() {
  return useQuery({
    queryKey: ['weather', 'forecast', 'location'],
    queryFn: async () => {
      console.log('Joylashuv bo\'yicha prognoz ma\'lumotlari olinmoqda...')
      const location = await getCurrentLocation()
      console.log('Joylashuv olindi:', location)
      const forecastData = await getForecastByCoords(location.lat, location.lon)
      console.log('Prognoz ma\'lumotlari olindi:', forecastData)
      return forecastData
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: (failureCount, error) => {
      // Don't retry if it's a geolocation error
      if (error.message.includes('Joylashuv') || error.message.includes('geolocation')) {
        return false
      }
      return failureCount < 2
    },
    retryDelay: 1000,
  })
}
