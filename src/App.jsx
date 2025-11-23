import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './global.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-slate-100">
      <h1 className="text-3xl font-bold text-blue-600">Tailwind is working 🎉</h1>
      <p className="text-lg text-gray-700">This text should be gray and centered.</p>
      <button className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600">Test Button</button>
    </div>
    </>
  )
}

export default App
