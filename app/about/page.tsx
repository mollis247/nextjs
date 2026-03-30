import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
        <div className=" flex items-center gap-2 px-10 lg:px-20 bg-blue-600 text-white py-4">
        <Link className="p-2" href={"/intro"}>
        About
        </Link>
        </div>
        This is about page
    </div>
  )
}

export default page