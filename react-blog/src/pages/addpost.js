import { useNavigate } from 'react-router-dom';
import BlogForm from '../components/blogform';

const AddPost = () => {
  const navigate = useNavigate();

  const handleSubmit = (blog) => {
    const existingBlogs = JSON.parse(localStorage.getItem('blogs')) || [];
    const newBlog = { ...blog, id: Date.now() };
    localStorage.setItem('blogs', JSON.stringify([...existingBlogs, newBlog]));
    navigate('/');
  };

  return (
    <div>
      <h1>Add New Post</h1>
      <BlogForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddPost;
