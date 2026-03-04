import React, { useEffect, useState } from 'react'
import { LiaBookSolid } from "react-icons/lia";
import { FaUsers } from "react-icons/fa6";
import { MdOutlineSettingsApplications } from "react-icons/md";
import AdminHeader from '../Components/AdminHeader';
import AdminSideBar from '../Components/AdminSideBar';
import { getAllBookAPI, getAllUsersAPI } from '../../Service/allAPIs';


function AdminDashboard() {
  const [allUsers, setAllUsers] = useState(0)
  const [allBooks, setAllBooks] = useState(0)
  const [token, setToken] = useState("")


  const getData= async () => {

     // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    try {
      const result = await getAllBookAPI(reqHeader)
      console.log(result);
      setAllBooks(result?.data?.length)

      const result2 = await getAllUsersAPI(reqHeader)
      console.log(result2);
      setAllUsers(result2?.data?.length)
    } catch (error) {
      
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if (token) {
      getData()
    }
  }, [token])

  return (
    <>
      <AdminHeader />

      <div className="md:grid md:grid-cols-5 gap-2 min-h-screen">

        {/* Sidebar */}
        <div className="col-span-1">
          <AdminSideBar />
        </div>

        {/* Right Dashboard Content */}
        <div className="col-span-4 p-10 bg-gray-50">
          <div className='md:grid grid-cols-3'>
            <div className='md:px-5 my-5 md:my-0'>
              <div className='bg-blue-800 p-4 flex items-center  rounded text-white'>
                <LiaBookSolid />
                <div className='flex ms-2'>
                  <h3>Total No:of Books :</h3>
                  <span className='ms-3'>{allBooks}</span>
                </div>
              </div>
            </div>
            <div className='md:px-5 my-5 md:my-0'>
              <div className='bg-green-800 p-4 flex items-center  rounded text-white'>
                <FaUsers />
                <div className='flex ms-2'>
                  <h3>Total No of users</h3>
                  <span className='ms-3'>{allUsers}</span>
                </div>
              </div>
            </div>
            <div className='md:px-5 my-5 md:my-0'>
              <div className='bg-amber-500 p-4 flex items-center  rounded text-white'>
                <MdOutlineSettingsApplications />
                <div className='flex ms-2'>
                  <h3>job Application :</h3>
                  <span className='ms-3'>50</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default AdminDashboard