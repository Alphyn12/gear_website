import { useEffect } from 'react'
import { useStore } from './store'
import DashboardLayout from './components/DashboardLayout'
import OperationContent from './components/OperationContent'

function App() {
  const theme = useStore((state) => state.theme)

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <DashboardLayout>
      <OperationContent />
    </DashboardLayout>
  )
}

export default App
