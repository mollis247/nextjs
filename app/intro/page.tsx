import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
   <div>
        <div className=" flex items-center gap-2 px-10 lg:px-20 bg-green-600 text-white py-4">
        <Link className="p-2" href={"/about"}>
        Intro
        </Link>
        </div>
        This is intro page
    </div>
  )
}

export default page