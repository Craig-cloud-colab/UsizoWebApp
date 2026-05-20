import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'

import App from './App'

test('renders mobile app shell title', () => {
  render(<App />)
  expect(screen.getByText('Usizo Web App')).toBeInTheDocument()
})
