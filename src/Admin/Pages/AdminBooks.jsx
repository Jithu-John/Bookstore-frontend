import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader';
import AdminSideBar from '../Components/AdminSideBar';
import { approveBookAPI, getAllAdminBooksAPI, getAllUsersAPI } from '../../Service/allAPIs';
import { ServerURL } from '../../Service/serverURL';

function AdminBook() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const [userList, setUserList] = useState([])

  const getAllBooks = async () => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getAllAdminBooksAPI(reqHeader)
      console.log(result);
      if (result?.status == 200) {
        setAllBooks(result.data)
      }

    } catch (error) {
      console.log(error);

    }
  }
  console.log(allBooks);

  // Approve book 
  const approveBook = async (id) => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    try {
      const result = await approveBookAPI(id, reqHeader)
      console.log(result);
      getAllBooks()

    } catch (error) {
      console.log(error);
    }
  }

  // Get all users 
  const getAllUsers = async () => {

    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    try {
      const result = await getAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setUserList(result.data)
      }

    } catch (error) {
      console.log(error);

    }
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    if (token) {
      getAllBooks()
      getAllUsers()
    }
  }, [token, userListStatus])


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
          <h1 className='text-3xl text-center font-bold'>All Collections</h1>
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => { setUserListStatus(false), setBookListStatus(true) }} className={bookListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Books</p>
            <p onClick={() => { setUserListStatus(true), setBookListStatus(false) }} className={userListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Users</p>
          </div>
          {/* books */}
          {bookListStatus &&
            <div className='md:grid grid-cols-4 w-full my-5'>
              {allBooks?.length > 0 ?
                allBooks?.map((book, index) => (
                  <div key={index} className='shadow rounded p-3 mx-4'>
                    <img width={"100%"} height={"300px"} src={book?.imageURL} alt="" />

                    <div className='flex flex-col justify-center items-center'>
                      <p className='text- font-bold text-lg text-center'>{book?.title}</p>
                      <p>{book?.author}</p>
                      <p className='text-amber-900 font-black'>₹{book?.discountPrice}</p>
                    </div>
                    {
                      book?.status == "Pending" ?
                        <button onClick={() => approveBook(book?._id)} type='button' className='w-full mt-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition font-semibold'>
                          Approve
                        </button>
                        :
                        book?.status == "approved" ?
                          <img style={{ width: "50px", borderRadius: "50%", marginLeft: "90px", marginTop: '10px' }} src="https://e7.pngegg.com/pngimages/302/913/png-clipart-approved-approved-thumbnail.png" alt="" />
                          :
                          <p className='mt-3 text-center text-white bg-red-400 rounded-lg'>SOLD</p>
                    }


                  </div>
                ))
                :
                <div>
                  <p>No Books Added</p>
                </div>
              }
            </div>}
          {/* users */}
          {userListStatus && <div className='p-6 bg-gray-100'>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {
                userList?.length > 0 ?
                  userList?.map((user, index) => (
                    <div key={index} className="bg-white rounded-lg shadow p-5">
                      <p className="text-red-500 text-sm font-semibold mb-3">
                        ID : {user?._id}
                      </p>
                      <div className="flex items-center gap-4">
                        <img
                          src={user?.prifileIMG == "" ? "https://i.pravatar.cc/100?img=3" : `${ServerURL}/uploadImages/${user?.prifileIMG}`}
                          alt=""
                          className="w-14 h-14 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="text-blue-600 font-semibold">
                            {user?.username}
                          </h3>
                          <p className="text-gray-500 text-sm">
                            {user?.email}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))

                  :

                  <p>No books added yet!!</p>

              }

            </div>
          </div>}
        </div>


      </div>
    </>
  )
}

export default AdminBook