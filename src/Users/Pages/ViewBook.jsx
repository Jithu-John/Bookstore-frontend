import React, { useEffect } from 'react'
import Header from '../../Common/Components/Header'
import { FaRegEye } from "react-icons/fa";
import { useState } from 'react';
import { IoIosCloseCircle } from "react-icons/io";
import { FaCameraRetro } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { makePaymentAPI, viewBookAPI } from '../../Service/allAPIs';
import { ServerURL } from '../../Service/serverURL';
import { loadStripe } from '@stripe/stripe-js';



function ViewBook() {
  const [modalStatus, setModalStatus] = useState(false)
  const [bookData, setBookData] = useState({})
  const { id } = useParams()
  console.log(id);

  const getBookDetails = async () => {
    const token = sessionStorage.getItem("token")

    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    try {
      const result = await viewBookAPI(id, reqHeader)
      console.log(result);
      if (result.status == 200) {
        setBookData(result.data)
      }
    } catch (error) {
      console.log(error);

    }
  }
  console.log(bookData);


  // Payment
  const handlePayment = async () => {
    console.log(`Inside payment`);
    const stripe = await loadStripe
      ("pk_test_51T5fu9IL4hHXUnmdlzMl3XCVF2fqoe5SDnnG0KyshxhneFVEwkI92eWAxNjFxU46ha97TQ55p72ndDCVAdAOq0Go009CvRcxDy")
    console.log(stripe);

    const token = sessionStorage.getItem("token")

    if (token) {

      // reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      try {
        const result = await makePaymentAPI(bookData, reqHeader)
        console.log(result);
        if (result.status == 200) {
          window.location.href = result.data.checkoutSessionURL 
        }
        
      } catch (error) {
        console.log(error);
      }
    }
  }

  useEffect(() => {
    getBookDetails()
  }, [])

  return (
    <>
      <Header />
      {/*  */}

      <div className='md:m-10 m-5'>
        <div className='border p-5 border-gray-200'>
          <div className='md:grid grid-cols-4 gap-x-10'>
            <div>
              <img src={bookData?.imageURL} alt="" />
            </div>

            <div className='col-span-3'>
              <div className='flex justify-between mt-5 md:mt-0'>
                <h1>{bookData?.title}</h1>
                <FaRegEye onClick={() => setModalStatus(true)} className='text-2xl' />
              </div>
              <p>{bookData?.author}</p>
              <div className='md:grid grid-cols-3 gap-5 my-10'>
                <p>{bookData?.publisher}</p>
                <p>{bookData?.language}</p>
                <p>{bookData?.noOfPages}</p>
                <p>{bookData?.userMail}</p>
                <p>{bookData?.price}</p>
                <p>{bookData?.discountPrice}</p>
                <p>{bookData?.isbn}</p>
                <p>{bookData?.category}</p>
              </div>
              <div className='md:my-10 my-4'>
                <p>{bookData?.abstract}</p>
              </div>
              <div>
                <Link to={"/books"} className='bg-blue-900 text-white p-2 rounded'>Back</Link>
                <button onClick={handlePayment} className='bg-green-800 text-white p-2 ms-5 rounded'>Buy Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}

      {modalStatus &&
        <div className='relative z-10 overflow-y-auto'>
          <div className='bg-gray-500/75 fixed inset-0'>
            <div className='flex justify-center items-center min-h-screen scroll-auto'>
              <div className='bg-white rounded-2xl md:w-250 w-100 '>
                <div className='flex justify-between items-center p-3 bg-black text-white'>
                  <h3>Book Name</h3>
                  <IoIosCloseCircle onClick={() => setModalStatus(false)} className='text-2xl' />
                </div>
                <div className='flex p-5'>
                  <FaCameraRetro className='mt-1 me-3' /><p>Camera Click of the book in the hand of seller.</p>
                </div>
                <div className='md:flex flex-wrap my-4 overflow-y-auto gap-5 p-5 justify-center items-center'>
                  {
                    bookData?.uploadImages?.length > 0 ?
                      bookData?.uploadImages?.map((img, index) => (
                        <img key={index} width={"250px"} height={"250px"} src={`${ServerURL}/imageUploads/${img}`} alt="" srcset="" />
                      ))

                      :
                      <h1>No image uploaded!!</h1>
                  }
                </div>
              </div>
            </div>
          </div>
        </div>}
    </>
  )
}

export default ViewBook
