import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { IoSearchSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { getHomeBookAPI } from '../../Service/allAPIs';

function Home() {
  const [homeBooks, setHomeBooks] = useState([])
  console.log(homeBooks);

  const getHomeBooks = async () => {
    try {
      const result = await getHomeBookAPI()
      console.log(result);
      setHomeBooks(result.data)

    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    getHomeBooks()
  }, [])

  return (
    <>
      <Header />
      <div style={{ height: "500px" }} className='flex flex-col justify-center items-center bg-[url(https://as2.ftcdn.net/v2/jpg/06/59/36/77/1000_F_659367778_NdVI1v6c7furKJE8DrEnRkVC52cHbvv1.jpg)] bg-cover bg-center text-white'>
        <div style={{ height: "500px", backgroundColor: "rgba{0,0,0,0.5" }} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-5xl font-bold'>Wounderful Gifts</h1>
          <p>Give your family and friends a book</p>

          <div className='mt-9'>
            <input type="text" placeholder='Search Book' className='bg-white ps-4 p-2 outline-none rounded-3xl placeholder-gray-500 w-100 text-black' />
            <IoSearchSharp className='text-gray-500' style={{ marginLeft: "360px", marginTop: "-28" }} />
          </div>
        </div>
      </div>

      {/* New Arrivals */}

      <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold'>NEW ARRIVALS</h1>
        <p>Explore our latest collections</p>

        <div className='md:grid grid-cols-4 w-full my-10'>
          {homeBooks?.map((book, index) => (
            <div key={index} className='shadow rounded p-3 mx-4'>
              <img width={"100%"} height={"300px"} src={book?.imageURL} alt="" />
              <div className='flex flex-col justify-center items-center'>
                <p className='text-blue-700 font-bold text-lg'>{book?.title}</p>
                <p>{book.author}</p>
                <p className='text-red-700 font-bold'>{book?.discountPrice}</p>
              </div>
            </div>
          ))
          }
        </div>
        <div>
          <Link to={"/books"} className='bg-blue-800 p-3 text-white font-bold'>Explore More...</Link>
        </div>
      </section>


      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center gap-10">


          <div className="md:w-1/2">
            <h4 className="text-sm uppercase">
              Featured Authors
            </h4>

            <h6 className="text-2xl font-semibold mt-2">
              Captivates with every word
            </h6>

            <p className="mt-6 leading-relaxed">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Explicabo ex doloremque dolor deserunt dolorum officiis nobis laboriosam maiores. Nesciunt pariatur ipsum ipsam nobis sed alias excepturi odit sint hic cumque!
              Praesentium, eveniet quasi? Officiis accusantium nam iste, porro, illo unde enim fugit dicta quia, nobis minima explicabo vel laudantium alias cumque totam cupiditate praesentium ipsa facere iure! Esse, nam debitis.
            </p>

            <p className="mt-4 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorum, laborum ducimus at voluptatem maiores dolore aliquam. Ab ipsam ut consequatur magni voluptatum tempore cum, possimus voluptas nihil nesciunt facere expedita.
              Ipsam ratione quam laudantium eum soluta quod dolore sapiente at, pariatur hic vero adipisci magni distinctio quia? Cupiditate eveniet excepturi libero ipsa, repellat soluta quibusdam molestias est sit corrupti possimus?
            </p>
          </div>


          <div className="md:w-1/2">
            <img
              src="https://www.clevergirlauthor.com/wp-content/uploads/2022/07/First-time-author.jpg"
              alt="Author"
              className="rounded-lg w-full"
            />
          </div>

        </div>
      </section>


      <section class="text-center py-7">
        <p class="text-sm uppercase ">
          Testimonials
        </p>
        <h2 class="text-3xl font-semibold mt-2">
          See What Others Are Saying
        </h2>
        <div className='flex items-center justify-center my-4'>
          <img className='w-54 h-54 rounded-full object-cover' src="https://media.istockphoto.com/id/1289220781/photo/portrait-of-happy-smiling-woman-at-desk.jpg?s=612x612&w=0&k=20&c=FtC05luuxRpiKRj5F84e2CiPf0h_ZuX6o7o5JwlNaJM=" alt="" />
        </div>
        <h3>
          Treesa Joseph
        </h3>

        <p className='mt-4 max-w-2xl mx-auto'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut velit esse debitis, tempore harum, porro laboriosam aliquid eveniet rerum excepturi earum eos optio deserunt doloremque error et? Iure, rerum quidem.
          Perferendis labore illum impedit aliquam corporis vero inventore delectus. Magni ea iure voluptate libero. Illum quidem impedit rerum dolor quibusdam sed ipsum saepe? Obcaecati fuga quo sunt illum, expedita error.
        </p>

      </section>
      <Footer />
    </>
  )
}

export default Home
