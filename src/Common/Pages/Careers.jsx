import React, { useState } from 'react'
import { HiExternalLink } from "react-icons/hi";
import Header from '../Components/Header';

function Careers() {
  const [modalStatus, setModalStatus] = useState(false)
  return (
    <>
    <Header/>
      <section className='max-w-6xl mx-auto px-6 py-5'>
        <div className='text-center'>
          <h1 className='text-center font-bold text-2xl mb-3'>Careers</h1>
          <p className='mt-4 max-w-2xl mx-auto'>Join our growing team of passionate developers,designers , and innivators.Explore current openings and take the nextstep in your carrer journey with us.</p>
        </div>

        <div>
          <div className='max-w-4xl mx-auto my-10'>
            <h1 className='text-2xl font-bold text-amber-900'>Current Openings</h1>
          </div>
          <div className='flex justify-center items-center flex-col '>
            <div className='flex gap-2'>
              <input type="text" placeholder='Search by Job title ' className='p-2 border border-yellow-600 text-brown w-100 rounded rounded-3' />
              <button className='bg-amber-700 text-white p-2 rounded rounded-2'>Search</button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div>
          <div className='max-w-4xl  mx-auto my-10 shadow rounded px-10 py-6'>
            <div className='flex justify-between '>
              <h1 className='text-xl font-bold border-b w-full pb-3'>Frontend Developer</h1>

              <button onClick={() => setModalStatus(true)} className=' bg-blue-700 text-white flex pt-2 px-4 font-bold rounded ms-3'>Apply<HiExternalLink className='text-2xl py-1' /></button>

            </div>
            <div className='pt-10'>
              <p className='font-bold'>Kochi</p>
              <p className='font-bold'>Job Type :</p>
              <p className='font-bold'>Sallary :</p>
              <p className='font-bold'>Qualification :</p>
              <p className='font-bold'>Experience :</p>
              <p>Description : Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo assumenda eaque esse magnam quibusdam repudiandae odit modi enim necessitatibus ea, at sequi praesentium? Ipsam doloribus quis eaque reiciendis laboriosam fugiat?</p>
            </div>
          </div>
        </div>
      </section>

      {modalStatus &&
        <div className='relative z-10 overflow-y-auto'>
          <div className='bg-gray-500/75 fixed inset-0'>
            <div className='flex justify-center items-center min-h-screen scroll-auto'>
              
              
                <div className='max-w-4xl bg-white  mx-auto my-10 shadow rounded px-10 py-6 w-full'>
                  <div className='flex justify-between'>
                    <h1 className='text-2xl font-bold'>Add Careers</h1>
                    <button onClick={() => setModalStatus(false)}>Back</button>
                  </div>
                  <div className='pt-10'>
                    <p className='font-bold'>Location</p>
                    <input type="text" className='w-full my-2 shadow rounded h-7'/>
                    <p className='font-bold'>Job Type :</p>
                    <input type="text" className='w-full my-2 shadow rounded h-7'/>
                    <p className='font-bold'>Sallary :</p>
                    <input type="text" className='w-full my-2 shadow rounded h-7'/>
                    <p className='font-bold'>Qualification :</p>
                    <input type="text" className='w-full my-2 shadow rounded h-7'/>
                    <p className='font-bold'>Experience :</p>
                    <input type="text" className='w-full my-2 shadow rounded h-7'/>
                    <p>Description : </p>
                    <textarea type="text" className='w-full my-2 shadow rounded'/>
                  </div>
                </div>
             
            </div>
          </div>
        </div>}
    </>
  )
}

export default Careers