import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CitySearch } from '../CitySearch'

describe('CitySearch', () => {
  it('renders search input and button', () => {
    const mockOnSearch = vi.fn()
    render(<CitySearch onSearch={mockOnSearch} />)
    
    expect(screen.getByPlaceholderText(/search for a city/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /search/i })).toBeInTheDocument()
  })

  it('calls onSearch when form is submitted with valid input', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search for a city/i)
    const button = screen.getByRole('button', { name: /search/i })
    
    await user.type(input, 'London')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('London')
  })

  it('calls onSearch when Enter key is pressed', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search for a city/i)
    
    await user.type(input, 'Paris')
    await user.keyboard('{Enter}')
    
    expect(mockOnSearch).toHaveBeenCalledWith('Paris')
  })

  it('does not call onSearch with empty input', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const button = screen.getByRole('button', { name: /search/i })
    
    await user.click(button)
    
    expect(mockOnSearch).not.toHaveBeenCalled()
  })

  it('trims whitespace from input', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search for a city/i)
    const button = screen.getByRole('button', { name: /search/i })
    
    await user.type(input, '  New York  ')
    await user.click(button)
    
    expect(mockOnSearch).toHaveBeenCalledWith('New York')
  })

  it('disables button when input is empty', () => {
    const mockOnSearch = vi.fn()
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const button = screen.getByRole('button', { name: /search/i })
    expect(button).toBeDisabled()
  })

  it('enables button when input has content', async () => {
    const mockOnSearch = vi.fn()
    const user = userEvent.setup()
    
    render(<CitySearch onSearch={mockOnSearch} />)
    
    const input = screen.getByPlaceholderText(/search for a city/i)
    const button = screen.getByRole('button', { name: /search/i })
    
    await user.type(input, 'Tokyo')
    
    expect(button).not.toBeDisabled()
  })
})
