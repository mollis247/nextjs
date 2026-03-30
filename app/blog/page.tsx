"use client"

import React, { useEffect, useState } from "react"
import { Post } from "../types"

const Page = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("https://dummyjson.com/posts?limit=100")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.posts) 
        setLoading(false)
      })
      .catch((err) => console.log(err))
  }, [])

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        Loading posts...
      </div>
    )
  }

  
  const postElements = []

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i]

    postElements.push(
      <div
        key={post.id}
        className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-6 flex flex-col justify-between hover:-translate-y-1"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition">
          {post.title}
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {post.body}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
          <span className="font-medium">
            👍 {post.reactions.likes} | 👎 {post.reactions.dislikes}
          </span>

          <span className="text-gray-400">
            👁 {post.views}
          </span>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Latest Posts
        </h1>
        <p className="text-gray-500">
          Explore trending articles
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {postElements}
      </div>

    </div>
  )
}

export default Page