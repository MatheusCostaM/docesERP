import Login from './pages/Login'
import Dashboard from './pages/Dashboard';
import { useState } from 'react'

function App() {

  const [screen, setScreen] = useState('login');

  return (
    <>
      {screen === 'login' && 
      (
        <Login setScreen={setScreen}/>
      )} 
      {screen === 'dash' && (
        <Dashboard/>
      )}    
    </>
  )
}

export default App
