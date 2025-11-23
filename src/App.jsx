import './global.css'
import Header from './components/Header.jsx'

function App() {


  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      {/* add padding-top so content is not hidden behind fixed header */}
      <main className="pt-28">
        {/* sections here */}
      </main>
    </div>
  )
}

export default App
