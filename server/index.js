const express = require('express');
const {randomBytes} = require('node:crypto');

const app = express();
const PORT = process.env.PORT || 3050;

app.use(express.json());

const posts = [];
const postComments = [];

app.get('/posts', (req, res) => {
  res.json({ posts: posts });
});

app.post('/posts', (req, res) => {
  const title = req.body.title;
  const post = {
    id: randomBytes(4).toString('hex'),
    title
  };
  posts.push(post);
  res.status(201).json({ 
    message: 'Post created successfully', 
    post: post});
});

app.get('/posts/:id/comments', (req, res) => {
 
  res.json({ comments: postComments });
});

app.post('/posts/:id/comments', (req, res) => {
  const postId = req.params.id;
  const content = req.body.content;
  const comment = {
    id: randomBytes(4).toString('hex'),
    postId,
    content
  };
  postComments.push(comment);
  res.status(201).json({ 
    message: 'Comment added successfully', 
    comment: comment });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});