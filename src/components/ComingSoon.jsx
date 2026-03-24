import React from 'react'
import AppShell from './AppShell'

const ComingSoon = ({ title }) => {
  return (
    <AppShell title={title}>
      <div className="flex flex-1 items-center justify-center px-[16px] py-[32px] md:px-[30px]">
        <div className="w-full max-w-[760px] rounded-[24px] border border-[#D9DEEA] bg-white px-[24px] py-[48px] text-center shadow-[0px_4px_14px_0px_#0C1A4B0A] md:px-[40px]">
          <h2 className="text-[32px] font-semibold leading-[130%] text-[#050505]">
            Coming Soon
          </h2>
          <p className="mt-[12px] text-[16px] leading-[160%] text-[#5D6472]">
            {title} is under construction and will be available soon.
          </p>
        </div>
      </div>
    </AppShell>
  )
}

export default ComingSoon
