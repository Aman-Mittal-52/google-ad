import PostCard from "../components/PostCard.jsx";
import AdUnit from "../components/AdUnit.jsx";
import { posts } from "../data/post.js";

export default function Home() {
  return (
    <>
      <AdUnit /> {/* top ad */}
      <div className="grid">
        {posts.map(p => <PostCard key={p.slug} post={p} />)}
      </div>
      <AdUnit /> {/* bottom ad */}
    </>
  );
}
