import './App.css';
import PostList from './PostList';
import PostCreate from './PostCreate';

const App = () => {
  return (
    <div className="container">
      <h1>Mono  app</h1>
      <PostCreate />
      <hr />
      <h1>Posts</h1>
      <PostList />
    </div>
  );
}

export default App;
