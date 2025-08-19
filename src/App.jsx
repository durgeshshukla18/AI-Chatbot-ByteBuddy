import { useState } from 'react'
import './App.css'
import ChatbotForm from './components/ChatbotLayout/ChatbotLayout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ChatbotForm />
    </>
  )
}

export default App
