import React from 'react'

function AdminHeader() {
    return (
        <>
            <div className='flex justify-between items-center p-3 md:px-10'>
                <div className='flex items-center '>
                    <img width={"60px"} height={"70px"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRA2qPcZNli2TNtUCSLQ4G994CnRqLOgGaNg&s" alt="" />
                    <h1 className='text-2xl ms-2 font-bold text-shadow-yellow-950 = '>BOOKSTORE</h1>
                </div>
                <div>
                    <button className='border border-black rounded px-3 py-3 ms-2 hover:bg-amber-800 hover:text-white'>Logout</button>
                </div>
            </div>
        </>
    )
}

export default AdminHeader