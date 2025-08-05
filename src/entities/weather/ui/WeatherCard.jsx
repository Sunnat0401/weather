import { motion } from 'framer-motion'
import { MapPin, Thermometer, Droplets, Wind, Eye } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/Card'
import { formatTemperature, capitalizeFirst, getWeatherIcon, kelvinToCelsius } from '@/shared/lib/utils'

export function WeatherCard({ weather, className }) {
  if (!weather) return null

  const temperature = kelvinToCelsius(weather.main.temp)
  const feelsLike = kelvinToCelsius(weather.main.feels_like)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      <Card className="overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>{weather.name}, {weather.sys.country}</span>
            </div>
            <img
              src={getWeatherIcon(weather.weather[0].icon)}
              alt={weather.weather[0].description}
              className="h-12 w-12"
            />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">
              {formatTemperature(temperature)}
            </div>
            <div className="text-lg text-muted-foreground">
              {capitalizeFirst(weather.weather[0].description)}
            </div>
            <div className="text-sm text-muted-foreground">
              His qilinadi {formatTemperature(feelsLike)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50"
            >
              <Thermometer className="h-5 w-5 text-red-500" />
              <div>
                <div className="text-sm text-muted-foreground">Namlik</div>
                <div className="font-semibold">{weather.main.humidity}%</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50"
            >
              <Wind className="h-5 w-5 text-blue-500" />
              <div>
                <div className="text-sm text-muted-foreground">Shamol</div>
                <div className="font-semibold">{weather.wind.speed} m/s</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50"
            >
              <Droplets className="h-5 w-5 text-blue-600" />
              <div>
                <div className="text-sm text-muted-foreground">Bosim</div>
                <div className="font-semibold">{weather.main.pressure} hPa</div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50"
            >
              <Eye className="h-5 w-5 text-gray-500" />
              <div>
                <div className="text-sm text-muted-foreground">Ko'rinish</div>
                <div className="font-semibold">{(weather.visibility / 1000).toFixed(1)} km</div>
              </div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
