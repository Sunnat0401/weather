import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/shared/providers/ThemeProvider'
import { Layout } from '@/shared/ui/Layout'
import { HomePage } from '@/pages/HomePage'
import { ForecastPage } from '@/pages/ForecastPage'
import { SettingsPage } from '@/pages/SettingsPage'

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/forecast" element={<ForecastPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}

export default App
