import { useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './router/router'

const AppLoadingIndicator = () => {
  console.log("App Loading Indicator is hit")

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>🚀 Loading Application Content...</p>
    </div>
  )
};

function App() {
  return (
    <RouterProvider router={router} fallbackElement={<AppLoadingIndicator />} />
  )
}

export default App
