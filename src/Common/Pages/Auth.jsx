import React, { useContext, useState } from 'react'
import { IoPersonCircleOutline } from "react-icons/io5";
import { Link, useNavigate } from 'react-router-dom';
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import { GoogleLoginAPI, loginAPI, registerAPI } from '../../Service/allAPIs';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { userAuthContext } from '../../ContextAPI/AuthContext';


function Auth({ register }) {
  const [showPassword, setShowPassword] = useState(false)
  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: ""
  })

  console.log(userData);
  console.log(register);
  // navigate
  const navigate = useNavigate()

  // clear input field
  const handleReset = () => {
    setUserData({ username: "", email: "", password: "" })
  }

  const { setAuthorisedUser } = useContext(userAuthContext)


  // Register
  const handleRegister = async () => {
    const { username, email, password } = userData // Destructure

    if (!username || !email || !password) {
      toast.info("Fill data compleately")
    } else {
      try {
        const result = await registerAPI(userData)
        console.log(result);
        if (result.status == 200) {
          navigate("/login")
          handleReset()
          // alert("Register successfully")
          toast.success(`Register successfully`)
        } else if (result.status == 401) {
          toast.warning(result.response.data)
          navigate("/login")
        } else {
          toast.error("Something went wrong")
        }

      } catch (error) {
        console.log(error);
      }
    }
  }

  // Login
  const handleLogin = async () => {
    const { email, password } = userData // Destructure
    if (!email || !password) {
      toast.info("Fill data completely")
    } else {
      try {
        const result = await loginAPI(userData)
        console.log(result);

        if (result.status == 200) {
          if (result.status == 200) {
            if (result.data.existingUser.role == "Admin") {
              navigate("/admin-dashboard")
            } else {
              navigate("/")
            }
          }

          handleReset()
          toast.success(`Login successful`)
          setAuthorisedUser(true)
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
          sessionStorage.setItem("token", result.data.token)
        } else if (result.status == 401) {
          toast.warning(result.response.data)
        } else {
          toast.error(`Something went wrong`)
        }
      } catch (error) {
        console.log(error);

      }
    }
  }

  // Google Login
  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse.credential);

    const details = jwtDecode(credentialResponse.credential)
    console.log(details);

    try {
      const result = await GoogleLoginAPI({
        username: details?.name,
        email: details?.email,
        password: "GooglePassword",
        profileImg: details?.picture

      })
      console.log(result);

      if (result.status == 200) {
        toast.success("Login Successfull!!")
        setAuthorisedUser(true)
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", result.data.token)

        if (result.data.user.role == "Admin") {
              navigate("/admin-dashboard")
            } else {
              navigate("/")
            }
      } else {
        toast.error(`Something went wrong`)
      }

    } catch (error) {
      console.log(error);

    }

  }

  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-no-repeat bg-cover bg-[url("https://static.vecteezy.com/system/resources/thumbnails/053/624/496/small/explore-creative-ideas-by-capturing-your-thoughts-in-an-open-notebook-on-a-vibrant-blue-background-photo.jpg")]'>
        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center'>Book Store</h1>
          <div style={{ width: "500px", }} className='bg-black rounded-2xl text-white p-5 flex flex-col justify-center items-center my-5'>
            <div style={{ width: "100px", height: "100px", borderRadius: "500%" }} className='border mb-5 flex justify-center items-center'>
              <IoPersonCircleOutline className='text-8xl' />
            </div>
            {register ? <h1 className='text-3xl' >Register</h1> :
              <h1 className='text-3xl' >Login</h1>}

            <form action="" className='my-5 w-full'>
              {register && <div>
                <label htmlFor="">UserName</label>
                <input value={userData.username} onChange={(e) => setUserData({ ...userData, username: e.target.value })} type="text" placeholder='Enter user name' className='bg-white p-2 w-full rounded placeholder-grey-500 my-5 text-black' />
              </div>}
              <div>
                <label htmlFor="">Email</label>
                <input value={userData.email} onChange={(e) => setUserData({ ...userData, email: e.target.value })} type="mail" placeholder='Enter user email' className='bg-white p-2 w-full rounded placeholder-grey-500 my-5 text-black' />
              </div>
              <div>
                <label htmlFor="">Password</label>
                <input value={userData.password} onChange={(e) => setUserData({ ...userData, password: e.target.value })} type={showPassword ? "text" : "password"} placeholder='Enter user password' className='bg-white p-2 w-full rounded placeholder-grey-500 my-5 text-black' />

                {showPassword ? <IoEyeOutline onClick={() => setShowPassword(false)} style={{ marginTop: "-50", marginLeft: "420px" }} className='text-gray-500 text-2xl cursor-pointer' /> :
                  <IoEyeOffOutline onClick={() => setShowPassword(true)} style={{ marginTop: "-50", marginLeft: "420px" }} className='text-gray-500 text-2xl cursor-pointer' />}

                <div>
                  <p className='text-xs text-orange-300 mt-3'>Never share your password with others</p>
                </div>
                <div className='text-center mt-4'>
                  {register ? <button onClick={handleRegister} type='button' className='bg-green-700 p-2 w-full rounded'>Register</button> :
                    <button onClick={handleLogin} type='button' className='bg-green-700 p-2 w-full rounded'>Login</button>}
                </div>
                <div className='mt-4 '>
                  {/* Google Authentication */}
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
                <div className='my-5 text-center'>
                  {register ? <p>Are you already a user? <Link className='text-orange-300' to={"/login"}>Login</Link></p> :
                    <p>Are you a new user? <Link className='text-orange-300' to={"/register"}>Register</Link></p>}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Auth
