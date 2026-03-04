import React from 'react'
import AdminHeader from '../Components/AdminHeader';
import AdminSideBar from '../Components/AdminSideBar';

function AdminCareers() {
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
          <h1 className="text-2xl font-bold">Admin Careers</h1>
        </div>

      </div>
    </>
  )
}

export default AdminCareers