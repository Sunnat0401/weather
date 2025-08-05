import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// Check if API key is configured
if (!API_KEY) {
  console.error('OpenWeatherMap API key is not configured. Please add VITE_OPENWEATHER_API_KEY to your .env file.')
}

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

export const getCurrentWeatherByCity = async (city) => {
  if (!API_KEY) {
    throw new Error('API kaliti sozlanmagan. .env faylida VITE_OPENWEATHER_API_KEY ni qo\'shing.')
  }
  
  const response = await api.get('/weather', {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric'
    }
  })
  return response.data
}

export const getForecastByCity = async (city) => {
  if (!API_KEY) {
    throw new Error('API kaliti sozlanmagan. .env faylida VITE_OPENWEATHER_API_KEY ni qo\'shing.')
  }
  
  const response = await api.get('/forecast', {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric'
    }
  })
  return response.data
}

export const getCurrentWeatherByCoords = async (lat, lon) => {
  if (!API_KEY) {
    throw new Error('API kaliti sozlanmagan. .env faylida VITE_OPENWEATHER_API_KEY ni qo\'shing.')
  }
  
  const response = await api.get('/weather', {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric'
    }
  })
  return response.data
}

export const getForecastByCoords = async (lat, lon) => {
  if (!API_KEY) {
    throw new Error('API kaliti sozlanmagan. .env faylida VITE_OPENWEATHER_API_KEY ni qo\'shing.')
  }
  
  const response = await api.get('/forecast', {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric'
    }
  })
  return response.data
}



export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Bu brauzer geolokatsiyani qo\'llab-quvvatlamaydi.'))
      return
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 15000, // 15 seconds
      maximumAge: 300000, // 5 minutes
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords
        console.log(`Joylashuv aniqlandi: lat=${latitude}, lon=${longitude}, aniqlik=${accuracy}m`)
        resolve({
          lat: latitude,
          lon: longitude,
          accuracy: accuracy
        })
      },
      (error) => {
        let errorMessage = 'Joylashuvni aniqlab bo\'lmadi.'
        
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Joylashuv ruxsati rad etildi. Brauzer sozlamalarida joylashuv ruxsatini yoqing.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Joylashuv ma\'lumotlari mavjud emas.'
            break
          case error.TIMEOUT:
            errorMessage = 'Joylashuvni aniqlash vaqti tugadi. Qaytadan urinib ko\'ring.'
            break
          default:
            errorMessage = `Joylashuv xatoligi: ${error.message}`
            break
        }
        
        console.error('Geolokatsiya xatoligi:', error)
        reject(new Error(errorMessage))
      },
      options
    )
  })
}
