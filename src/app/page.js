import Homepage from '@/components/Homepage'
import React from 'react'

export const metadata = {
  title: 'Dashboard',
  description: 'View student information, updates, and quick parent dashboard insights.',
}

const page = () => {
  return (
    <div>
      <Homepage/>
    </div>
  )
}

export default page
