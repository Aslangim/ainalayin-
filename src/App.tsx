import HelloWorld from './components/HelloWorld'
import MastersList from './components/MastersList'
import './App.css'

function App() {
  return (
    <main className="app-container min-h-screen py-10">
      <HelloWorld />
      <div className="mt-20">
        <MastersList />
      </div>
    </main>
  )
}

export default App
