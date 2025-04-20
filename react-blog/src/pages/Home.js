import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogList from '../components/bloglist';

const Home = () => {
  const [blogs, setBlogs] = useState(() => {
    const savedBlogs = localStorage.getItem('blogs');
    return savedBlogs ? JSON.parse(savedBlogs) : [];
  });

  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs));
  }, [blogs]);

  const handleDelete = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id));
  };

  return (
    <div>
      <h1>My Blog</h1>
      <Link to="/add" className="add-button">Add New Post</Link>
      <BlogList blogs={blogs} onDelete={handleDelete} />
    </div>
  );
};

export default Home;