import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="card">
      <Link to={`/post/${post.slug}`}><h3>{post.title}</h3></Link>
      {post.coverUrl && <img className="cover" src={post.coverUrl} alt="" />}
      <p className="meta">/post/{post.slug}</p>
      <p style={{ marginTop: 8 }}>{post.excerpt}</p>
      <div style={{ marginTop: 8 }}>
        <Link className="btn" to={`/post/${post.slug}`}>Read</Link>
      </div>
    </div>
  );
}
