import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/loader/Loader";
import PostCard from "../components/postcard/PostCard";
import type { Post } from "../types/index";

const Home = () => {
	const [posts, setPosts] = useState<Post[]>([]);
	const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(true);
	const [search, setSearch] = useState("");

	useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
        setPosts(res.data);
        setFilteredPosts(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };

    fetchPosts();
    
	}, []);

	const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
		const query = e.target.value.toLowerCase();
		setSearch(query);
		setFilteredPosts(
			posts.filter((post) => post.title.toLowerCase().includes(query))
		);
	};

	return (
		<div>
			<h1 className="text-3xl font-bold text-primary mb-4">All Blog Posts</h1>

			<div className="flex items-center gap-3 mb-6">
				<input
					type="text"
					value={search}
					onChange={handleSearch}
					placeholder="Filter posts by title..."
					className="border rounded-md px-4 py-2 w-full shadow-sm"
				/>
				{loading && <Loader />}
			</div>

			{loading ? (
				<p>Loading...</p>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
					{filteredPosts.map((post) => (
						<PostCard key={post.id} post={post} />
					))}
				</div>
			)}
		</div>
	);
};

export default Home;
