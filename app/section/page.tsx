import PostList from '../components/PostList'
import { PostType } from '../types'


const getPosts = async () => {
    const data = await fetch("https://dummyjson.com/posts?limit=100")
    const posts: PostType[] = (await data.json()).posts
    return posts
}


const page = () => {
    const posts=getPosts()
  return (
    <div>

        <PostList posts={posts}/>
    </div>
  )
}

export default page