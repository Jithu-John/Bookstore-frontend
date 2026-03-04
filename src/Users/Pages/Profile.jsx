import React, { useContext, useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import EditProfile from './EditProfile'
import { MdVerified } from "react-icons/md";
import { addBookAPI, bookStatusAPI, getUserBoughtBooksAPI, removeBookStatusAPI } from '../../Service/allAPIs';
import { toast } from 'react-toastify';
import { ServerURL } from '../../Service/serverURL';
import { userUpdateContext } from '../../ContextAPI/ContextShare';


function Profile() {
  const [sellBookStatus, setSellBookStatus] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [purchaseHistory, setPurchaseHistory] = useState(false)
  const [bookDetails, setBookDetails] = useState({ //to store book details
    title: "",
    author: "",
    noOfPages: "",
    imageURL: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadImages: []
  });
  console.log(bookDetails)

  const {userEditResponse} = useContext(userUpdateContext)


  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  //state for storing token
  const [token, setToken] = useState("")
  //to display book status
  const [userBook, setUserBook] = useState([])
  //for purchase history
  const [purchasedBooks, setPurchasedBooks] = useState([])

  const [userName, setUserName] = useState("")
  const [userBio, setUserBio] = useState("")
  const [userProfileImage, setUserProfileImage] = useState("")

  const handleUploadBookImage = (e) => {   //function for upload Book image
    console.log(e.target.files)

    //create a temporay variable due to data loss
    const fileArray = bookDetails.uploadImages
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadImages: fileArray })

    //to display the image for that so create a variable for syoring image's url
    const url = URL.createObjectURL(e.target.files[0])
    console.log(url)
    setPreview(url)

    //due to data loss from url so that, to store the 3 books images as list create a variable booKImageArray
    const bookImageArray = previewList
    bookImageArray.push(url)
    setPreviewList(bookImageArray)
  }
  console.log(previewList)

  //function for reset button
  const handleReset = () => {
    setBookDetails({
      title: "",
      author: "",
      noOfPages: "",
      imageURL: "",
      price: "",
      discountPrice: "",
      abstract: "",
      publisher: "",
      language: "",
      isbn: "",
      category: "",
      uploadImages: []
    })
    setPreview("")
    setPreviewList([])
  }

  const handleAddBook = async () => {
    const { title, author, noOfPages, imageURL, price, discountPrice, abstract, publisher, language, isbn, category, uploadImages } = bookDetails
    if (!title || !author || !noOfPages || !imageURL || !price || !discountPrice || !abstract || !publisher || !language || !isbn || !category || uploadImages.length == 0) {
      alert('Fill the details completely')
    } else {
      //reqHeader
      const reqHeader = {
        "Authorization":`Bearer ${ token }`
    }
    //reqBody
    const reqBody = new FormData()
    // append - reqBody.append("key",value)
    // reqBody.append("title",title)
    // reqBody.append("author",author)

    for (let key in bookDetails) {
      if (key != "uploadImages") {
        reqBody.append(key, bookDetails[key])
      } else {
        bookDetails.uploadImages.forEach(img => {
          reqBody.append("uploadImages", img)
        })
      }
    }
    try {
      const result = await addBookAPI(reqBody, reqHeader)
      console.log(result)

      if (result.status == 200) {
        toast.success('Book Add Successfully')
      } else if (result.status == 401) {
        toast.warning(result.response.data)
      } else {
        toast.error('Something went wrong')
      }
    } catch (error) {
      console.log(error)
    }
  }
}
console.log(token)

//display book status
const displayStatus = async () => {
  //reqHeader
  const reqHeader = {
    "Authorization": `Bearer ${ token }`
}
try {
  const result = await bookStatusAPI(reqHeader)
  console.log(result)
  if (result.status == 200) {
    setUserBook(result.data)
  }
} catch (error) {
  console.log(error)
}
  }

//remove user added book
const removeBook = async (id) => {
  //reqHeader
  const reqHeader = {
    "Authorization": `Bearer ${ token }`
}
try {
  const result = await removeBookStatusAPI(id, reqHeader)
  console.log(result)
  if (result.status == 200) {
    displayStatus()
    toast.success('Book Deleted Successfully')
  } else {
    toast.error('Something went wromg')
  }
} catch (error) {
  console.log(error)
}
  }

//get user brought book-purchase history
const getUserBoughtBook = async () => {
  //reqHeader
  const reqHeader = {
    "Authorization": `Bearer ${token}`
  }
  try {
    const result = await getUserBoughtBooksAPI(reqHeader)
    console.log(result)
    if (result.status == 200) {
      setPurchasedBooks(result.data)
    }

  } catch (error) {
    console.log(error)
  }
}
console.log(purchasedBooks)



useEffect(() => {
  if (sessionStorage.getItem("token")) {
    setToken(sessionStorage.getItem("token"))
  }
  displayStatus()
  getUserBoughtBook()
}, [bookStatus, purchasedBooks])

useEffect(() => {
  if (sessionStorage.getItem("token")) {
    const user = JSON.parse(sessionStorage.getItem('existingUser'))
    setUserName(user?.username)
    setUserBio(user?.bio)
    setUserProfileImage(user?.prifileIMG)
  }
}, [userEditResponse])


return (
  <>

    <Header />

    <div className='bg-black w-full h-40 sm:h-52'></div>

    <div className='flex justify-center sm:justify-start px-4 sm:px-16 -mt-20'>
      <div className='bg-white p-2 rounded-full w-40 h-40 sm:w-56 sm:h-56 shadow-lg'>
        <img className='w-full h-full rounded-full object-cover'
          src={userProfileImage == "" ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKfj6RsyRZqO4nnWkPFrYMmgrzDmyG31pFQ&s"
            :
            `${ServerURL}/uploadImages/${userProfileImage}`

          } alt="" />
      </div>
    </div>

    {/* Name and Edit Button */}
    <div className='flex flex-col sm:flex-row justify-between px-4 sm:px-16 mt-6'>
      <div className='flex items-center justify-center sm:justify-start'>
        <h1 className='font-bold text-2xl sm:text-3xl'>{userName}</h1>
        <MdVerified className='text-blue-500 ms-2 text-xl sm:text-2xl' />
      </div>

      <div className='flex justify-center sm:justify-end mt-3 sm:mt-0'>
        <EditProfile className='text-2xl' />
      </div>
    </div>

    {/* Description */}
    <p className='px-4 sm:px-16 my-5 text-justify'>{userBio}</p>

    {/* tab section */}
    <div className='flex justify-center items-center my-8 font-medium text-lg gap-2'>
      <p onClick={() => { setSellBookStatus(true), setBookStatus(false), setPurchaseHistory(false) }} className={sellBookStatus ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Sell Book</p>
      <p onClick={() => { { setBookStatus(true), setSellBookStatus(false), setPurchaseHistory(false) } }} className={bookStatus ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Book Status</p>
      <p onClick={() => { { setPurchaseHistory(true), setBookStatus(false), setSellBookStatus(false) } }} className={purchaseHistory ? 'text-blue-500 p-4 border-gray-200 border rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Purchase History</p>
    </div>

    {/* sellBook */}
    {sellBookStatus &&
      <div>
        <div className='p-10 my-20 mx-5 bg-gray-200'>
          <h1 className='text-center text-3xl font-medium'>Book Details</h1>
          <div className='md:grid grid-cols-2 mt-10 w-full'>
            <div className='px-3'>
              <div className='mb-3'>
                <input value={bookDetails.title} onChange={(e) => setBookDetails({ ...bookDetails, title: e.target.value })} type="text" placeholder='Title' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.author} onChange={(e) => setBookDetails({ ...bookDetails, author: e.target.value })} type="text" placeholder='Author' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.noOfPages} onChange={(e) => setBookDetails({ ...bookDetails, noOfPages: e.target.value })} type="text" placeholder='No:of pages' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.imageURL} onChange={(e) => setBookDetails({ ...bookDetails, imageURL: e.target.value })} type="text" placeholder='Image URL' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.price} onChange={(e) => setBookDetails({ ...bookDetails, price: e.target.value })} type="text" placeholder='Price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.discountPrice} onChange={(e) => setBookDetails({ ...bookDetails, discountPrice: e.target.value })} type="text" placeholder='Discount price' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.abstract} onChange={(e) => setBookDetails({ ...bookDetails, abstract: e.target.value })} type="text" placeholder='Abstract' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
            </div>

            <div className='px-3'>
              <div className='mb-3'>
                <input value={bookDetails.publisher} onChange={(e) => setBookDetails({ ...bookDetails, publisher: e.target.value })} type="text" placeholder='Publisher' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.language} onChange={(e) => setBookDetails({ ...bookDetails, language: e.target.value })} type="text" placeholder='Language' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.isbn} onChange={(e) => setBookDetails({ ...bookDetails, isbn: e.target.value })} type="text" placeholder='ISBN' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3'>
                <input value={bookDetails.category} onChange={(e) => setBookDetails({ ...bookDetails, category: e.target.value })} type="text" placeholder='Category' className='w-full p-2 rounded placeholder-gray-400 text-black bg-white' />
              </div>
              <div className='mb-3 flex justify-center items-center mt-10'>
                {!preview ?
                  <label htmlFor="bookImage">
                    <input onClick={(e) => handleUploadBookImage(e)} type="file" className='hidden' name="" id="bookImage" />
                    <img width={"200px"} height={"200px"} src="https://static.vecteezy.com/system/resources/thumbnails/004/640/699/small_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg" alt="" />
                  </label>
                  :
                  <img src={preview} alt="" width={"200px"} height={"200px"} />
                }
              </div>
              {/* for Book Image upload */}


              {preview &&
                <div className='flex justify-center items-center gap-2'>
                  {/* to display the booklist  */}
                  {
                    previewList?.map((imgURL, index) => (
                      <img key={index} src={imgURL} width={'70px'} height={'70px'} alt="" />
                    ))
                  }
                  {previewList.length < 3 &&
                    <label htmlFor="bookImage">
                      <input onClick={(e) => handleUploadBookImage(e)} type="file" className='hidden' name="" id="bookImage" />
                      <img width={"70px"} height={"70px"} src="https://static.vecteezy.com/system/resources/thumbnails/004/640/699/small_2x/circle-upload-icon-button-isolated-on-white-background-vector.jpg" alt="" />
                    </label>
                  }
                </div>
              }
            </div>
          </div>
          <div className='p-3 w-full flex md:justify-end justify-center mt-8 gap-2'>
            <button type='button' onClick={handleReset} className='py-2 px-3 rounded bg-orange-600 text-white hover:bg-white hover:border hover:text-black'>Reset</button>
            <button type='button' onClick={handleAddBook} className='py-2 px-3 rounded bg-green-600 text-white hover:bg-white hover:border hover:text-black'>Submit</button>
          </div>
        </div>
      </div>}

    {/* BookStatus   */}
    {bookStatus &&
      <div>
        <div className='p-4 sm:p-10 my-10 shadow rounded'>
          {userBook?.length > 0 ?
            userBook?.map((book, index) => (
              <div key={index} className='bg-gray-200 p-4 sm:p-8 rounded mt-4'>
                <div className='grid md:grid-cols-[3fr_1fr] gap-6'>
                  <div className='px-2'>
                    <h1 className='text-xl sm:text-2xl'>{book?.title}</h1>
                    <h2>{book?.author}</h2>
                    <h3 className='tect-blue-600'>{book?.price}</h3>
                    <p className='text-justify mt-2'>{book?.abstract}</p>
                    <div className='flex gap-4 mt-5 flex-wrap'>
                      {
                        book?.status == "pending" ?
                          <img className='w-18 h-14' src="https://www.psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="" />
                          :
                          book?.status == "approved " ?
                            <img className='w-18 h-14' src="https://juststickers.in/wp-content/uploads/2017/08/seal-of-approval.png" alt="" />
                            :
                            <img className='w-18 h-14' src="https://cdn-icons-png.flaticon.com/512/6188/6188726.png" alt="" />
                      }

                    </div>
                  </div>
                  <div className='px-2 flex flex-col justify-center items-center'>
                    <img src={book?.imageURL} className='w-52 h-76 object-cover rounded' alt="" />
                    <div className='flex justify-end mt-4'>
                      <button onClick={() => removeBook(book?._id)} type='button' className='p-2 rounded bg-red-600 text-white hover:bg-gray-600 hover:border hover:border-red-600'>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))

            :

            <div className='flex flex-col justify-center items-center mt-10'>
              <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" className='w-40 h-40' alt="" />
              <p className='text-red-600 text-xl sm:text-2xl'>NO BOOK ADDED YET</p>
            </div>
          }

        </div>
      </div>}

    {/* purchaseHistory  */}
    {purchaseHistory && <div>
      <div className='p-4 sm:p-10 my-10 shadow rounded'>
        {purchasedBooks?.length > 0 ?
          purchasedBooks?.map((book, index) => (
            <div className='bg-gray-200 p-4 sm:p-8 rounded mt-4'>
              <div className='grid md:grid-cols-[3fr_1fr] gap-6'>
                <div className='px-2'>
                  <h1 className='text-xl sm:text-2xl'>{book?.title}</h1>
                  <h2>{book?.author}</h2>
                  <h3 className='tect-blue-600'>{book?.price}</h3>
                  <p className='text-justify mt-2'>{book?.abstract}</p>
                </div>
                <div className='px-2 flex flex-col justify-center items-center'>
                  <img src={book?.imageURL} className='w-52 h-76 object-cover rounded' alt="" />
                </div>
              </div>
            </div>
          ))

          :
          <div className='flex flex-col justify-center items-center mt-10'>
            <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" className='w-40 h-40' alt="" />
            <p className='text-red-600 text-xl sm:text-2xl'>NO BOOK ADDED YET</p>
          </div>
        }

      </div>
    </div>}
  </>
)
}

export default Profile
