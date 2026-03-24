import React from 'react'
import Icons from './Icons'

const Navbar = ({ title = 'Dashboard' }) => {
  return (
    <div className='flex flex-row items-center justify-between shadow-[0px_8px_19.1px_0px_#004B8F0D] bg[#FCFCFC]- p-[30px]'>
      <h2 className='text-[36px] font-semibold leading-[130%]'>
        {title}

      </h2>
      <div className='lg:flex hidden flex-row items-center  gap-[35px] justify-center'>
        <div className=' flex items-center justify-center rounded-full px-[15px] py-[13px] bg-[#E6E6F1] '>
          <Icons icon="bell"/>
        </div>
        <div className='flex flex-row items-center justify-center'>

          <img src="/assets/Profile.png" alt="Rajpal Singh profile" />
          <div className='flex flex-col items-start justify-center'>
            <h5 className='text-[18px] font-semibold leading-[160%] text-[#050505] '>Rajpal Singh</h5>
            <p className='text-[14px] font-normal leading-[160%] text-[#02066F]'>Parent</p>

          </div>
        </div>
        
</div>
    </div>
  )
}

export default Navbar
