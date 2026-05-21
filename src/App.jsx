import { useState, useEffect } from "react";
import Post from "./components/Post";

const App = () => {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetch("/api/posts")
      .then((res) => res.json())
      .then((res) => setPosts(res));
  }, []);

  return (
    <>
      <div className="container">
        <h1 className="my-4">Blog api user frontend</h1>
        {posts ? (
          <ul>
            {posts.map((post) => (
              <Post
                key={post.id}
                title={post.title}
                abstract={post.abstract}
                id={post.id}
              />
            ))}
          </ul>
        ) : (
          <h1>no posts available</h1>
        )}
      </div>
    </>
  );
};

export default App;
