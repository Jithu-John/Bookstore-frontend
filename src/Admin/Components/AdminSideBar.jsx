import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MdDashboard } from "react-icons/md";
import { SiBookstack } from "react-icons/si";
import { MdCastForEducation } from "react-icons/md";
import { IoMdSettings } from "react-icons/io";
import { ServerURL } from '../../Service/serverURL';
import { adminUpdateContext } from '../../ContextAPI/ContextShare';

function AdminSideBar() {

  const [profileImage, setProfileImage] = useState("")
  const [username, setUsername ] = useState("")
  const {adminEditResponse} = useContext(adminUpdateContext)
  console.log(username);
  

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const data =JSON.parse(sessionStorage.getItem("existingUser"))
      setProfileImage(data?.prifileIMG)
      setUsername(data?.username)
    }
  }, [adminEditResponse])

  return (
    <>
      <div className='bg-amber-700 md:min-h-screen h-fit md:flex text-center flex-col py-10'>
        <div className='flex justify-center'>
          <img width={"120px"} height={"120px"} style={{ borderRadius: "50%" }} src={ profileImage == "" ? "https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg?w=360" : `${ServerURL}/uploadImages/${profileImage}`} alt="" />
        </div>
        <h1 className='mt-3'>{username}</h1>
        <div className='md:text-left mx-auto mt-5'>
          <div className='mt-5 text-white'>
            <Link to={"/admin-dashboard"} className='flex'><MdDashboard className='mt-1 me-1' />Dashboard</Link>
          </div>
          <div className='mt-5 text-white'>
            <Link to={"/admin-books"} className='flex'> <SiBookstack className='mt-1 me-1' />Books</Link>
          </div>
          <div className='mt-5 text-white'>
            <Link to={"/admin-career"} className='flex'><MdCastForEducation className='mt-1 me-1' />Careers</Link>
          </div>
          <div className='mt-5 text-white'>
            <Link to={"/admin-settings"} className='flex'> <IoMdSettings className='mt-1 me-1' />Settings</Link>
          </div>
        </div>

      </div>
    </>
  )
}

export default AdminSideBar