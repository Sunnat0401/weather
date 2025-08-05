import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatTemperature(temp, unit = 'C') {
  return `${Math.round(temp)}°${unit}`
}

export function formatDate(timestamp) {
  const date = new Date(timestamp * 1000)
  const weekdays = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan']
  const months = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun', 'Iyul', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek']
  
  const weekday = weekdays[date.getDay()]
  const month = months[date.getMonth()]
  const day = date.getDate()
  
  return `${weekday}, ${day} ${month}`
}

export function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function getWeatherIcon(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`
}

export function kelvinToCelsius(kelvin) {
  return kelvin - 273.15
}

export function kelvinToFahrenheit(kelvin) {
  return (kelvin - 273.15) * 9/5 + 32
}
