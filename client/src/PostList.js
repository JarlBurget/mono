import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CommentsList from './CommentsList';
import CommentCreate from './CommentCreate';

const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:3050/posts');
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchPosts();
  }, []); // run once on mount

  // Log posts whenever they change (optional)
  useEffect(() => {
    console.log(posts);
  }, [posts]);

  const postsForRender = posts.map(post => (
    <div className="card" style={{ width: '30%' }} key={post.id}>
      <div className="card-body">
        <h3>{post.title}</h3>
        <CommentsList postId={post.id} />
        <CommentCreate postId={post.id} />
      </div>
    </div>
  ));

  return (
    <div className="d-flex flex-row flex-wrap justify-content-between">
      {postsForRender}
    </div>
  );
};

export default PostList;
