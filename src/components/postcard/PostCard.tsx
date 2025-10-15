import { Link } from "react-router-dom";
import type { Post } from "../../types/index";

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  const shortBody = post.body.slice(0, 80) + "...";

  return (
    <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
      <h2 className="font-semibold text-lg mb-2 truncate">{post.title}</h2>
      <p className="text-gray-600 text-sm mb-4">{shortBody}</p>
      <Link
        to={`/post/${post.id}`}
        className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-900"
      >
        Read More
      </Link>
    </div>
  );
};

export default PostCard;
