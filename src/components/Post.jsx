import { Link } from "react-router";

const Post = ({ title, abstract, id }) => (
  <div className="mt-2 card">
    <div className="card-body">
      <h3 className="mt-2 card-title">
        <Link to={`/posts/${id}`}>{title}</Link>
      </h3>
      <p className="mt-2 card-text">{abstract}</p>
    </div>
  </div>
);

export default Post;
