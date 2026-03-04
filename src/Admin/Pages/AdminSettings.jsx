import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader';
import AdminSideBar from '../Components/AdminSideBar';
import { ServerURL } from '../../Service/serverURL';
import { toast } from 'react-toastify';
import { updateAdminProfilAPI } from '../../Service/allAPIs';
import { adminUpdateContext } from '../../ContextAPI/ContextShare';

function AdminSettings() {
  const [adminData, setAdminData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profileImage: ""
  })

  const [existingProfile, setExistingProfile] = useState("")
  const [preview, setPreview] = useState("")
  const [token, setToken] = useState("")
  console.log(adminData, existingProfile);

  const {setAdminEditResponse} = useContext(adminUpdateContext)

  const handleUploadImage = (e) => {
    console.log(e);
    setAdminData({ ...adminData, profileImage: e.target.files[0] })
    setPreview(URL.createObjectURL(e.target.files[0]))
  }


  // update admin profile
  const handleUpdate = async () => {
    const { username, password, confirmPassword, profileImage } = adminData
    console.log(username, password, confirmPassword, profileImage);

    if (!username || !password || !confirmPassword) {
      toast.warning("Fill the data completely")
    } else {
      if (password != confirmPassword) {
        toast.warning("Password and confirm password must be same!!!")
      } else {
        // reqHeader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }

        const reqBody = new FormData()
        reqBody.append("username", username)
        reqBody.append("password", password)
        reqBody.append("profileImage", profileImage)

        if (preview) {
          const result = await updateAdminProfilAPI(reqBody, reqHeader)
          console.log(result);

          if (result.status == 200) {
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            toast.success(`Profile Update Successfully!!!`)
            setAdminEditResponse(result)
          } else {
            alert(`Somethig Went Wrong`)
          }

        } else {
          const result = await updateAdminProfilAPI(adminData, reqHeader)
          console.log(result);

          if (result.status == 200) {
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            toast.success(`Profile Update Successfully!!!`)
            setAdminEditResponse(result)
          } else {
            alert(`Somethig Went Wrong`)
          }
        }
      }
    }
  }

  // Reset Data
  const handleReset = async () => {
    if (sessionStorage.getItem("token")) {
      const data = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminData({ username: data?.username, password: data?.password, confirmPassword: data?.password })
      setExistingProfile(data?.prifileIMG)
      setPreview("")
    }
  }



  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      const data = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminData({ username: data?.username, password: data?.password, confirmPassword: data?.password })
      setExistingProfile(data?.prifileIMG)
    }
  }, [])

  return (
    <>
      <AdminHeader />

      <div className="md:grid md:grid-cols-5 gap-2">

        {/* Sidebar */}
        <div className="col-span-1">
          <AdminSideBar />
        </div>

        {/* Right Dashboard Content */}
        <div className="col-span-4 p-10">
          <h1 className="text-2xl text-center my-5 font-bold">Settings</h1>
          <div className='md:grid grid-cols-2 gap-5 items-center'>
            <div className='mt-5'>
              <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque nam molestiae cum? Necessitatibus, quis expedita! Sunt impedit assumenda rerum distinctio voluptatibus id incidunt cumque necessitatibus? Similique soluta quo aliquid porro!
                Sit, animi? Architecto laboriosam delectus provident? Pariatur voluptates molestiae reiciendis quasi est maiores ipsum rerum possimus in sed aliquid, cum a perferendis, dolorem laborum odit quod repellendus harum et corporis.
              </p>
              <p className='text-justify mt-7'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque nam molestiae cum? Necessitatibus, quis expedita! Sunt impedit assumenda rerum distinctio voluptatibus id incidunt cumque necessitatibus? Similique soluta quo aliquid porro!
                Sit, animi? Architecto laboriosam delectus provident? Pariatur voluptates molestiae reiciendis quasi est maiores ipsum rerum possimus in sed aliquid, cum a perferendis, dolorem laborum odit quod repellendus harum et corporis.
              </p>

            </div>

            <div className='rounded bg-blue-100 p-10 flex justify-center items-center flex-col mx-15 md:mt-0'>
              <div>
                <label htmlFor="proimg" className='flex justify-center text-center'>
                  <input onChange={(e) => handleUploadImage(e)} type="file" id='proimg' className='hidden' />
                  {
                    existingProfile == "" ?
                      <img style={{ borderRadius: "50%" }} width={"200px"} src={preview ? preview : "https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"} alt="" />
                      :
                      <img style={{ borderRadius: "50%" }} width={"200px"} src={preview ? preview : useState`${ServerURL}/uploadImages/${existingProfile}`} alt="" />
                  }
                </label>
                <div className='md-3 w-full'>
                  <label htmlFor="">Username</label>
                  <input onChange={(e) => setAdminData({ ...adminData, username: e.target.value })} value={adminData?.username} type="text" name="" id="" placeholder='Enter Username' className='p-2 bg-gray-200 text-black w-full placeholder:gray-600 rounded' />
                </div>
                <div className='md-3 w-full'>
                  <label htmlFor="">Password</label>
                  <input onChange={(e) => setAdminData({ ...adminData, password: e.target.value })} value={adminData?.password} type="text" name="" id="" placeholder='Enter Username' className='p-2 bg-gray-200 text-black w-full placeholder:gray-600 rounded' />
                </div>
                <div className='md-3 w-full'>
                  <label htmlFor="">Conform Password</label>
                  <input onChange={(e) => setAdminData({ ...adminData, confirmPassword: e.target.value })} value={adminData?.confirmPassword} type="text" name="" id="" placeholder='Enter Username' className='p-2 bg-gray-200 text-black w-full placeholder:gray-600 rounded' />
                </div>
                <div className='my-3 w-full flex justify-evenly'>
                  <button onClick={handleReset} type='button' className='bg-gray-500 text-white px-4 py-2 rounded'>Reste</button>
                  <button onClick={handleUpdate} type='button' className='bg-green-700 text-white px-4 py-2 rounded'>Update</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}


export default AdminSettings
