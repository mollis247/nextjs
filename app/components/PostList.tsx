"use client"

import React from "react"
import { PostType } from "../types"
import { use } from "react"


const PostList = ({ posts }: { posts: Promise<PostType[]> }) => {
    const allPosts = use(posts) 
  return (
   <div className="max-w-7xl mx-auto px-6 py-20">

  {/* HEADER */}
  <div className="text-center mb-14">
    <h1 className="text-4xl font-bold text-gray-900 mb-3">
      Explore Posts
    </h1>
    <p className="text-gray-500">
      Discover insights, ideas, and trends
    </p>
  </div>

  {/* GRID */}
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

    {allPosts.map((post) => (
      <div
        key={post.id}
        className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition duration-300 p-6 flex flex-col justify-between hover:-translate-y-2 border border-gray-100"
      >

        {/* TOP */}
        <div>

          {/* TITLE */}
          <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition">
            {post.title}
          </h2>

          {/* BODY */}
          <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3">
            {post.body}
          </p>

          {/* TAGS */}
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag: string, index: number) => (
              <span
                key={index}
                className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">

          <span className="flex items-center gap-2 font-medium">
            <span>👍 {post.reactions.likes}</span>
            <span className="text-gray-300">|</span>
            <span>👎 {post.reactions.dislikes}</span>
          </span>

          <span className="text-gray-400 flex items-center gap-1">
            👁 {post.views}
          </span>

        </div>

      </div>
    ))}

  </div>

</div>
  )
}

export default PostList