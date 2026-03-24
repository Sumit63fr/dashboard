import React from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

const AppShell = ({ title, children }) => {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <Navbar title={title} />
        {children}
      </div>
    </div>
  )
}

export default AppShell
