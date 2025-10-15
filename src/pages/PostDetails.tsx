import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Post, User } from "../types/index";
import Loader from "../components/loader/Loader";

const PostDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        setPost(res.data);
        const userRes = await axios.get(`https://jsonplaceholder.typicode.com/users/${res.data.userId}`);
        setAuthor(userRes.data);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  if (loading) return <Loader />;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-primary mb-3">{post.title}</h1>
      {author && <p className="text-gray-500 mb-4">By {author.name}</p>}
      <p className="text-gray-700 mb-6">{post.body}</p>
      <Link
        to="/"
        className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-900"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default PostDetails;
