import React from 'react'
import Navbar from './components/Navbar'
import ChatBox from './components/ChatBox'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <ChatBox />
      </main>
      <Footer />
    </div>
  )
}

export default App
