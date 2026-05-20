import { useParams } from "react-router"
import {useState, useEffect} from "react"

const PostDetail = () => {
    const {id} = useParams()
    const [post, setPost] = useState(null)

    useEffect(() => {
        fetch(`/api/posts/${id}`)
        .then(res => res.json())
        .then(res => setPost(res))
    }, [])

    return (
        <>
        {
            post ? (
                <>
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>
                </>
            ) : (
            <h1>post not available</h1>
            )
        }
        </>
    )

}

export default PostDetail