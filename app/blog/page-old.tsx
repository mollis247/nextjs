import { exportPages } from 'next/dist/export/worker'
import React from 'react'
import { Post } from '../types'

const page = async () => {


    const data = await fetch('https://api.vercel.app/blog')

    const posts: Post[] = await data.json()
    console.log(posts)

    return (
       <div className="max-w-7xl mx-auto px-6 py-20">

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    {posts.map((post: Post) => (
      <div
        key={post.id}
        className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 flex flex-col justify-between"
      >

        
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">
          {post.category}
        </span>

        
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          {post.title}
        </h2>

        
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {post.content}
        </p>

        
        <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">

          <span className="font-medium">
            {post.author}
          </span>

          <span>
            {post.date}
          </span>

        </div>

      </div>
    ))}

  </div>

</div>
    )
}




export default page