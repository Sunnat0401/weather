import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Settings, Sun, Moon, MapPin, Save } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/Card'
import { Switch } from '@/shared/ui/Switch'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/Button'
import { useTheme } from '@/shared/providers/ThemeProvider'
import { storage, STORAGE_KEYS } from '@/shared/lib/storage'

export function SettingsPage() {
  const { theme, toggleTheme } = useTheme()
  const [defaultCity, setDefaultCity] = useState('')
  const [temperatureUnit, setTemperatureUnit] = useState('C')
  const [saved, setSaved] = useState(false)

  // Load settings from storage
  useEffect(() => {
    const storedCity = storage.get(STORAGE_KEYS.DEFAULT_CITY, '')
    const storedUnit = storage.get(STORAGE_KEYS.TEMPERATURE_UNIT, 'C')
    
    setDefaultCity(storedCity)
    setTemperatureUnit(storedUnit)
  }, [])

  const handleSaveSettings = () => {
    storage.set(STORAGE_KEYS.DEFAULT_CITY, defaultCity)
    storage.set(STORAGE_KEYS.TEMPERATURE_UNIT, temperatureUnit)
    
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleClearSettings = () => {
    storage.remove(STORAGE_KEYS.DEFAULT_CITY)
    storage.remove(STORAGE_KEYS.TEMPERATURE_UNIT)
    
    setDefaultCity('')
    setTemperatureUnit('C')
    
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Sozlamalar
        </h1>
        <p className="text-lg text-muted-foreground">
          Ob-havo ilovasi tajribangizni sozlang
        </p>
      </motion.div>

      <div className="max-w-2xl mx-auto space-y-6">
        {/* Theme Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                {theme === 'light' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
                <span>Ko'rinish</span>
              </CardTitle>
              <CardDescription>
                Yorug' va qorong'u mavzu o'rtasida tanlang
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium">Qorong'u Rejim</div>
                  <div className="text-sm text-muted-foreground">
                    {theme === 'dark' ? 'Qorong\'u mavzu yoqilgan' : 'Yorug\' mavzu yoqilgan'}
                  </div>
                </div>
                <Switch
                  checked={theme === 'dark'}
                  onCheckedChange={toggleTheme}
                  aria-label="Qorong'u rejimni yoqish/o'chirish"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Default City Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Asosiy Joylashuv</span>
              </CardTitle>
              <CardDescription>
                Tez ob-havo ma'lumotlari uchun asosiy shaharingizni belgilang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="default-city" className="text-sm font-medium">
                  Asosiy Shahar
                </label>
                <Input
                  id="default-city"
                  type="text"
                  placeholder="Shahar nomini kiriting (masalan: Toshkent, Samarqand)"
                  value={defaultCity}
                  onChange={(e) => setDefaultCity(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Temperature Unit Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Birliklar</span>
              </CardTitle>
              <CardDescription>
                Afzal ko'rgan harorat birligingizni tanlang
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="celsius"
                    name="temperature"
                    value="C"
                    checked={temperatureUnit === 'C'}
                    onChange={(e) => setTemperatureUnit(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <label htmlFor="celsius" className="text-sm font-medium">
                    Selsiy (°C)
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id="fahrenheit"
                    name="temperature"
                    value="F"
                    checked={temperatureUnit === 'F'}
                    onChange={(e) => setTemperatureUnit(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <label htmlFor="fahrenheit" className="text-sm font-medium">
                    Farengeyt (°F)
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Save Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex space-x-4"
        >
          <Button 
            onClick={handleSaveSettings}
            className="flex-1"
            disabled={saved}
          >
            <Save className="h-4 w-4 mr-2" />
            {saved ? 'Saqlandi!' : 'Sozlamalarni Saqlash'}
          </Button>
          <Button 
            onClick={handleClearSettings}
            variant="outline"
          >
            Hammasini Tozalash
          </Button>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">
                  <strong>Eslatma:</strong> Sozlamalaringiz brauzeringizda mahalliy saqlanadi.
                </p>
                <p>
                  Asosiy shaharni belgilash ilovaga tashrif buyurganingizda ob-havo ma'lumotlarini avtomatik yuklaydi.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
