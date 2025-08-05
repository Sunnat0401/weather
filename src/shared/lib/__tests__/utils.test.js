import { describe, it, expect } from 'vitest'
import { 
  formatTemperature, 
  formatDate, 
  capitalizeFirst, 
  kelvinToCelsius, 
  kelvinToFahrenheit 
} from '../utils'

describe('Utils', () => {
  describe('formatTemperature', () => {
    it('should format temperature with default Celsius unit', () => {
      expect(formatTemperature(25.7)).toBe('26°C')
    })

    it('should format temperature with Fahrenheit unit', () => {
      expect(formatTemperature(77.5, 'F')).toBe('78°F')
    })

    it('should round temperature to nearest integer', () => {
      expect(formatTemperature(25.4)).toBe('25°C')
      expect(formatTemperature(25.6)).toBe('26°C')
    })
  })

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = new Date('2024-01-15')
      const formatted = formatDate(date)
      expect(formatted).toMatch(/Mon, Jan 15/)
    })
  })

  describe('capitalizeFirst', () => {
    it('should capitalize first letter', () => {
      expect(capitalizeFirst('hello world')).toBe('Hello world')
    })

    it('should handle empty string', () => {
      expect(capitalizeFirst('')).toBe('')
    })

    it('should handle single character', () => {
      expect(capitalizeFirst('a')).toBe('A')
    })
  })

  describe('kelvinToCelsius', () => {
    it('should convert Kelvin to Celsius', () => {
      expect(kelvinToCelsius(273.15)).toBe(0)
      expect(kelvinToCelsius(373.15)).toBe(100)
    })
  })

  describe('kelvinToFahrenheit', () => {
    it('should convert Kelvin to Fahrenheit', () => {
      expect(kelvinToFahrenheit(273.15)).toBe(32)
      expect(kelvinToFahrenheit(373.15)).toBe(212)
    })
  })
})
