import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { FaTwitterSquare } from "react-icons/fa";

function Footer() {
    return (
        <>


            <footer className="bg-gray-900">
                <div className=" w-full  text-white">
                    <div className="grid grid-cols-2 gap-10 ms-35 px-4 py-20 md:grid-cols-3  ">
                        <div>
                            <h2 className="mb-6  font-bold text-heading ">About Us</h2>
                            <p className='text-sm'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsa voluptatibus debitis, illum ut rerum a aspernatur. Sapiente dolores excepturi distinctio.

                            </p>
                            
                        </div>
                        <div>
                            <h2 className="mb-6  font-bold text-heading ">Newsletter</h2>
                            <p className='text-sm'>Stay update with our latest trends and book arrivals</p>
                            <div className='flex  mt-2'>
                                <input className='p-1 w-full rounded border-2 border-white me-2' type="text" />
                                <button className='btn bg-amber-400 text-black p-3 rounded'><FaArrowRight /></button>
                            </div>
                            
                        </div>
                        <div>
                            <h2 className="mb-6  font-bold text-heading ">Follow Us</h2>
                            <p className='text-sm'>Lets be social</p>
                            <div className='flex  mt-2'>
                                <button className='btn text-2xl bg-black text-white  me-3 rounded'><AiFillInstagram  /></button>
                                <button className='btn text-2xl bg-black text-white  me-3 rounded'><FaFacebookSquare /></button>
                                <button className='btn text-2xl bg-black text-white  me-3 rounded'><BsLinkedin /></button>
                                <button className='btn text-2xl bg-black text-white  me-3 rounded'><FaTwitterSquare /> </button>
                            </div>  
                        </div>
                        
                    </div>
                    <div class="px-4  py-6 md:flex items-center justify-center">
                        <span class="text-sm text-body sm:text-center">© 2026 <a href="https://flowbite.com/">Jithu</a>. All Rights Reserved.
                        </span>
                        
                    </div>
                </div>
            </footer>

        </>
    )
}

export default Footer
