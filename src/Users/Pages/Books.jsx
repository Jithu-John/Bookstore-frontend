import React, { useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import { Link } from 'react-router-dom'
import { getAllBookAPI } from '../../Service/allAPIs'

function Books() {

  const [token, setToken] = useState("")
  const [allBooks, setallBooks] = useState([])
  const [tempBooks, setTempBooks] = useState([])
  const [allCategories, setAllCategories] = useState([])
  const [searchKey, setSearchKey] = useState("")

  const getAllBooks = async () => {

    if (token) {
      // reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await getAllBookAPI(searchKey, reqHeader)
        console.log(result);
        setallBooks(result.data)
        setTempBooks(result.data)
        const tempArray = result.data.map(item => item.category)

        const tempCategory = [...new Set(tempArray)]
        setAllCategories(tempCategory)
      } catch (error) {
        console.log(error);

      }
    }

  }
  console.log(token);
  console.log(allBooks);


  const filterBook = (category) => {
    if (category == "No Filter") {
      setallBooks(tempBooks)
    } else {
      setallBooks(tempBooks?.filter(item => item.category == category))
    }
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
    getAllBooks()

  }, [token, searchKey])


  return (
    <>
      <Header />

      <div className='flex justify-center items-center flex-col my-5'>
        <h1 className='text-3xl font-bold my-5'>Collections</h1>

        <div className='flex m-5 gap-1'>
          <input value={searchKey} onChange={(e) => setSearchKey(e.target.value)} className='p-2 border border-gray-200 text-black w-100 placeholder-gray-600 ' placeholder='Search by Title' type="text" />
          <button className='bg-blue-900 text-white p-2 rounded rounded-2'>Search</button>
        </div>
      </div>

      {/* grid */}
      <div className='md:grid grid-cols-4 md:px-20 p-5 mb-10'>
        <div className='col-span-1 shadow p-3'>
          <div>
            <h1 className=''>Filter</h1>
          </div>
          <div>
            {allCategories?.map((item, index) => (
              <div onClick={() => filterBook(item)} className='mt-3'>
                <input type="radio" id='category' />
                <label htmlFor="">{item}</label>
              </div>
            ))

            }
            <div onClick={() => filterBook("No Filter")} className='mt-3'>
              <input type="radio" id='category' />
              <label htmlFor="">No Filter</label>
            </div>

          </div>
        </div>

        <div className='col-span-3'>
          <div className='md:grid grid-cols-4 mt-5 md:mt-0'>
            {allBooks?.length > 0 ?
              allBooks?.map((book, index) => (
                <div key={index} className='shadow rounded p-3 mx-4 ' hidden={book.status == "Pending" || book.status == "sold"}>
                  <img width={"100%"} height={"300px"} src={book?.imageURL} alt="" />
                  <div className='flex flex-col justify-center items-center'>
                    <p className='text-blue-700 font-bold text-lg'>{book?.title}</p>
                    <p>{book?.author}</p>
                    <p className='text-red-700 font-bold'>{book?.discountPrice}</p>
                  </div>
                  <div className='flex justify-center items-center mt-3'>
                    <Link to={`/view/${book?._id}/book`} className='bg-blue-800 text-white p-2 w-100'>View Book</Link>
                  </div>
                </div>
              ))
              :

              <h1>No Book added yet!!</h1>
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default Books
