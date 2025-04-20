import { useNavigate, useParams } from 'react-router-dom';
import BlogForm from '../components/blogform';

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const existingBlogs = JSON.parse(localStorage.getItem('blogs')) || [];
  const blogToEdit = existingBlogs.find(blog => blog.id === parseInt(id));

  const handleSubmit = (updatedBlog) => {
    const updatedBlogs = existingBlogs.map(blog => 
      blog.id === parseInt(id) ? { ...updatedBlog, id: blog.id } : blog
    );
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    navigate('/');
  };

  if (!blogToEdit) {
    return <div>Blog post not found</div>;
  }

  return (
    <div>
      <h1>Edit Post</h1>
      <BlogForm onSubmit={handleSubmit} initialData={blogToEdit} />
    </div>
  );
};

export default EditPost;