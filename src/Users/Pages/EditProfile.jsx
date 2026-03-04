import React, { useContext, useEffect, useState } from 'react'
import { ServerURL } from '../../Service/serverURL';
import { toast } from 'react-toastify';
import { updateUserProfilAPI } from '../../Service/allAPIs';
import { userUpdateContext } from '../../ContextAPI/ContextShare';

function EditProfile() {
    const [offcanvas, setOffcanvas] = useState(false)
    const [userdetails, setUserDetails] = useState({
        username: "",
        password: "",
        confirmPassword: "",
        bio: "",
        profileImage: ""
    })
    console.log(userdetails);
    


    const [preview, setPreview] = useState("")
    const [existingProfile, setExistingProfile] = useState("")

    const {setUserEditResponse} = useContext(userUpdateContext)

    const handleImageUpload = (e) => {
        console.log(e);

        setUserDetails({ ...userdetails, profileImage: e.target.files[0]})

        setPreview(URL.createObjectURL(e.target.files[0]))
    }

     console.log(existingProfile);

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const user = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserDetails({ username: user?.username, password: user?.password, confirmPassword: user?.password, bio: user?.bio })
            setExistingProfile(user?.prifileIMG)
        }
    }, [])


    const handleReset = () => {
        const user = JSON.parse(sessionStorage.getItem("existingUser"))
        setUserDetails({ username: user?.username, password: user?.password, confirmPassword: user?.password, bio: user?.bio })
        setExistingProfile(user?.prifileIMG)
        setPreview("")
    }

    const handleProfileUpdate = async () => {
        const { username, password, confirmPassword, bio, profileImage } = userdetails
        console.log(username, password, confirmPassword, bio, profileImage);

        if (!username || !password || !confirmPassword || !bio) {
            toast.info("Enter the details completely")
        } else {
            if (password != confirmPassword) {
                toast.warning("Password and confirm must be same!!")
            } else {
                const token = sessionStorage.getItem("token")
                // RreqHeader
                const reqHeader = {
                    "Authorization": `Bearer ${token}`
                }

                if (preview) {
                    const reqBody = new FormData()
                    for (let key in userdetails) {
                        reqBody.append(key, userdetails[key])
                    }
                    const result = await updateUserProfilAPI(reqBody, reqHeader)
                    console.log(result);
                    if (result.status == 200) {
                        toast.success(`Profile Update Successfully`)
                        sessionStorage.setItem("existingUser", JSON.stringify(result.data))
                        setUserEditResponse(result.data)
                        setOffcanvas(false)
                    }
                } else {
                    const result = await updateUserProfilAPI(userdetails, reqHeader)
                    console.log(result);
                    if (result.status == 200) {
                        toast.success(`Profile Update Successfully`)
                        sessionStorage.setItem("existingUser", JSON.stringify(result.data))
                        setUserEditResponse(result.data)
                        setOffcanvas(false)
                    }
                }
            }
        }

    }

    return (
        <>
            <button onClick={() => setOffcanvas(true)} className='flex px-4 font-bold border border-blue-200 text-blue-600 rounded'>
                Edit
            </button>

            <div>
                {
                    offcanvas &&
                    <>
                        <div className='fixed inset-0 bg-gray-500/75 w-full h-full'></div>
                        <div className='bg-white h-full w-90 z-50 fixed top-0 left-0'>
                            <div className='bg-gray-900 px-3 py-4 flex justify-between text-white text-2xl'>
                                <h1>Edit User Profile</h1>
                                <button onClick={() => setOffcanvas(false)}>X</button>
                            </div>
                            <div className='flex justify-center items-center flex-col my-5'>
                                <label htmlFor="ProfilePic">
                                    <input onChange={(e) => handleImageUpload(e)} type="file" className='hidden' id='ProfilePic' />
                                    {existingProfile == "" ?
                                        <img src={preview ? preview : "https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"} style={{ height: "150px", width: "150px", borderRadius: "50%" }} alt="" />
                                        :
                                        <img src={preview ? preview : `${ServerURL}/uploadImages/${existingProfile}`} style={{ height: "150px", width: "150px", borderRadius: "50%" }} alt="" />
                                    }
                                </label>
                            </div>
                            <div className='mt-10 mb-3 w-full px-5'>
                                <input value={userdetails.username} onChange={(e) => setUserDetails({ ...userdetails, username: e.target.value })} type="text" placeholder='Username' className='w-full border-gray-300 placeholder-gray-500 p-2 rounded' />
                            </div>
                            <div className='mt-5 mb-3 w-full px-5'>
                                <input value={userdetails.password} onChange={(e) => setUserDetails({ ...userdetails, password: e.target.value })} type="text" placeholder='Password' className='w-full border-gray-300 placeholder-gray-500 p-2 rounded' />
                            </div>
                            <div className='mt-5 mb-3 w-full px-5'>
                                <input value={userdetails.confirmPassword} onChange={(e) => setUserDetails({ ...userdetails, confirmPassword: e.target.value })} type="text" placeholder='Confirm Password' className='w-full border-gray-300 placeholder-gray-500 p-2 rounded' />
                            </div>
                            <div className='mt-5 mb-3 w-full px-5'>
                                <textarea value={userdetails.bio} onChange={(e) => setUserDetails({ ...userdetails, bio: e.target.value })} type="text" placeholder='Bio' className='w-full border-gray-300 placeholder-gray-500 p-2 rounded' />
                            </div>
                            <div className='flex justify-end w-full px-5'>
                                <button onClick={handleReset} className='bg-amber-500 text-white rounded m-2 px-4 py-2'>Reset</button>
                                <button onClick={handleProfileUpdate} className='bg-green-600 text-white rounded m-2 px-3 py-2'>Update</button>
                            </div>
                        </div>
                    </>
                }
            </div>
        </>
    )
}

export default EditProfile
