import { useParams, Link } from "react-router-dom";
import { posts } from "../data/post.js";
import AdUnit from "../components/AdUnit.jsx";

export default function Post() {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);

  if (!post) {
    return <div className="card">Post not found. <Link className="btn" to="/">Go Home</Link></div>;
  }

  return (
    <>
      <AdUnit /> {/* in-article/top */}
      <article className="card">
        <h1>{post.title}</h1>
        {post.coverUrl && <img className="cover" src={post.coverUrl} alt="" />}
        <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{post.content}</p>
        <div style={{ marginTop: 12 }}>
          <Link className="btn" to="/">← Back</Link>
        </div>
      </article>
      <AdUnit /> {/* bottom */}
    </>
  );
}
