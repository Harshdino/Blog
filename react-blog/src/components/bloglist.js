import { Link } from 'react-router-dom';
import BlogPost from './blogpost';

const BlogList = ({ blogs, onDelete }) => {
  return (
    <div className="blog-list">
      {blogs.length === 0 ? (
        <p>No blog posts yet. Add one to get started!</p>
      ) : (
        blogs.map(blog => (
          <BlogPost key={blog.id} blog={blog} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default BlogList;