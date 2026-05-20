import { Link } from "react-router"

const Post = ({title, abstract, id}) => <div>
    <Link to={`/posts/${id}`}>{title}</Link>
    <p>{abstract}</p>
</div>

export default Post