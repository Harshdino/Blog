import { Link } from 'react-router-dom';

const BlogPost = ({ blog, onDelete }) => {
  return (
    <div className="blog-post">
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
      <div className="blog-actions">
        <Link to={`/edit/${blog.id}`} className="edit-button">Edit</Link>
        <button onClick={() => onDelete(blog.id)} className="delete-button">
          Delete
        </button>
      </div>
    </div>
  );
};

export default BlogPost;