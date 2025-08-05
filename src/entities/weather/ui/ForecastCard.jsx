import { motion } from 'framer-motion'
import { Card, CardContent } from '@/shared/ui/Card'
import { formatTemperature, formatDate, capitalizeFirst, getWeatherIcon, kelvinToCelsius } from '@/shared/lib/utils'

export function ForecastCard({ forecast, index }) {
  if (!forecast) return null

  const temperature = kelvinToCelsius(forecast.main.temp)
  const minTemp = kelvinToCelsius(forecast.main.temp_min)
  const maxTemp = kelvinToCelsius(forecast.main.temp_max)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="text-center hover:shadow-lg transition-shadow">
        <CardContent className="p-4 space-y-3">
          <div className="text-sm font-medium text-muted-foreground">
            {formatDate(forecast.dt * 1000)}
          </div>
          
          <img
            src={getWeatherIcon(forecast.weather[0].icon)}
            alt={forecast.weather[0].description}
            className="h-16 w-16 mx-auto"
          />
          
          <div className="space-y-1">
            <div className="text-2xl font-bold text-primary">
              {formatTemperature(temperature)}
            </div>
            <div className="text-xs text-muted-foreground">
              {formatTemperature(minTemp)} / {formatTemperature(maxTemp)}
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {capitalizeFirst(forecast.weather[0].description)}
          </div>
          
          <div className="text-xs text-muted-foreground">
            {forecast.main.humidity}% namlik
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
