'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icons from './Icons'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: '/' },
  { id: 'performance', label: 'Academic Performance', icon: 'performance', href: '/academic-performance' },
  { id: 'fee', label: 'Fee status', icon: 'fee', href: '/fee-status' },
]

const bottomItems = [
  { id: 'settings', label: 'Settings', icon: 'setting', href: '/settings', activeClass: 'bg-[#0000F5] text-white', idleClass: 'text-[#4C4C4C] hover:bg-[#F4F7FB]' },
  { id: 'logout', label: 'Log Out', icon: 'logout', href: '/logout', activeClass: 'bg-[#0000F5] text-white', idleClass: 'text-[#FF6A5C] hover:bg-[#FFF3F1]' },
]

const Sidebar = () => {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen max-lg:justify-between  items-center lg:items-start w-[88px] flex-col bg-[#FCFCFC] px-[12px] pt-[18px] shadow-[8px_0px_19.1px_0px_#004B8F0D] lg:w-[325px] lg:px-[24px]">
      <div>
        <div className="mb-[34px] hidden lg:block">
          <Icons icon="logo" className="h-auto w-[152px]" />

        </div>
        <div className="mb-[34px] lg:hidden block">
          <Icons icon="logo1" className="h-auto w-[152px]" />

        </div>

        <nav className="flex flex-col gap-[14px]">
          {menuItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={`flex max-lg:p-2 lg:h-[54px] w-full lg:w-[277px] items-center justify-center gap-0 rounded-full px-0 text-left transition-colors lg:h-auto lg:justify-start lg:gap-[10px] lg:px-[16px] lg:py-[12px] ${pathname === item.href
                  ? 'bg-[#0000F5] text-white'
                  : 'text-[#313131] hover:bg-[#F4F7FB]'
                }`}
            >
              <Icons icon={item.icon} />
              <span className="hidden text-[16px] font-medium leading-[160%] lg:inline">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <span className='h-[1px] my-5 w-full bg-[#F9F4FF]'></span>
      <div>
        <div className=" flex flex-col  lg:gap-[18px]">
          {bottomItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={`flex h-[48px] items-center justify-center gap-0 rounded-full px-0 text-left transition-colors lg:h-[40px] lg:justify-start lg:gap-[10px] lg:px-[12px] ${pathname === item.href ? item.activeClass : item.idleClass
                }`}
            >
              <Icons icon={item.icon} />
              <span className="hidden text-[16px] font-medium leading-[160%] lg:inline">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
        <div className='lg:hidden flex flex-col items-center gap-3'>
          <div className=' flex  flex-col  justify-center '>
            <Icons icon="bell" />
          </div>
          <img src="/assets/Profile.png" alt="Rajpal Singh profile" />
        </div>
      </div>

      

    </div>
  )
}

export default Sidebar
