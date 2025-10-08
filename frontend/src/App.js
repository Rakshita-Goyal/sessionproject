import React from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

function App() {
  const [reload, setReload] = React.useState(false);
  return (
    <div style={{ padding: 20 }}>
      <h1>Online Bookstore</h1>
      <BookForm onAdded={() => setReload(!reload)} />
      <BookList key={reload} />
    </div>
  );
}

export default App;
