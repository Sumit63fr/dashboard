import React from 'react'
import Icons from './Icons'
import AppShell from './AppShell'

const studentCards = [
  {
    id: 1,
    image: '/assets/student3.png',
    name: 'Rohan Duhan',
    className: '2nd',
    phone: '+91 8986527831',
  },
  {
    id: 2,
    image: '/assets/student2.png',
    name: 'Mohan Duhan',
    className: '3rd',
    phone: '+91 8986527831',
  },
  {
    id: 3,
    image: '/assets/student1.png',
    name: 'Sohan Duhan',
    className: '6th',
    phone: '+91 8986527831',
  },
]

const Homepage = () => {
  return (
    <AppShell title="Dashboard">
        <div className="flex flex-col  px-[30px] pb-[24px]">
          <div
            className="mt-6 flex w-full items-center justify-between rounded-[12px] bg-cover bg-center bg-no-repeat md:px-[55px]"
            style={{ backgroundImage: "url('/assets/bgimage.png')" }}
          >
            <div className="flex h-full flex-col items-start justify-center  py-[20px] ">
              <p className="text-[12px] font-medium leading-[100%] text-white/75 md:text-[16px]">
                September 6, 2023
              </p>
              <h1 className="mb-[8px] mt-[6px] text-[24px] font-semibold leading-[160%] text-white md:text-[48px]">
                Welcome, Rajpal Singh!
              </h1>
              <p className="max-w-[420px] text-[11px] font-medium leading-[100%] text-white/70 md:text-[16px]">
                Always stay updated in your Parent portal.
              </p>
            </div>
            <div className=" hidden lg:block">
              <img src="/assets/person.png" alt="" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-[28px] leading-[130%] my-[30px] font-semibold text-[#050505]">
              My Students
            </h3>
          <div className="grid gap-[16px] max-[1260px]:grid-cols-1 max-[1800px]:grid-cols-2 grid-cols-3 ">
            {studentCards.map((student) => (
              <div
                key={student.id}
                className="flex flex-col md:flex-row  items-center gap-[16px] rounded-[14px] border border-[#D9DEEA] bg-white  p-2 2xl:p-[20px]  shadow-[0px_4px_14px_0px_#0C1A4B0A]"
              >
                <img
                  src={student.image}
                  alt={student.name}
                  className="   rounded-[10px] object-cover"
                />

                <div className="flex flex-1 flex-col gap-[14px]">
                  <div className="flex items-start gap-[10px]">
                    <div className="flex  items-center justify-center rounded-full bg-[#7D80E01A] py-2 px-3   ">
                      <Icons icon="student" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[14px] font-medium leading-[160%] text-[#050505]">
                        Student Name:
                      </p>
                      <h5 className="text-[16px]  font-semibold leading-[160%] text-[#050505]">
                        {student.name}
                      </h5>
                    </div>
                  </div>

                  <div className="flex items-start gap-[10px]">
                    <div className="flex  items-center justify-center rounded-full  bg-[#7D80E01A] py-2 px-2 ">
                      <Icons icon="class" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[14px] font-medium leading-[160%] text-[#050505]">
                        Class:
                      </p>
                      <h5 className="text-[16px] font-semibold leading-[160%] text-[#050505]">
                        {student.className}
                      </h5>
                    </div>
                  </div>

                  <div className="flex items-start gap-[10px]">
                    <div className="flex  items-center justify-center rounded-full  bg-[#7D80E01A] p-2 ">
                      <Icons icon="phone" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[14px] font-medium leading-[160%] text-[#050505]">
                        Phone No:
                      </p>
                      <h5 className="text-[16px] font-semibold leading-[160%] text-[#050505]">
                        {student.phone}
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          </div>

        </div>
    </AppShell>
  )
}

export default Homepage
