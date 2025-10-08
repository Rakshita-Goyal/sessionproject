import React, { useEffect, useState } from 'react';
import API from '../api';

export default function BookList() {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    const res = await API.get('/books');
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    await API.delete(`/books/${id}`);
    loadBooks();
  };

  useEffect(() => { loadBooks(); }, []);

  return (
    <div>
      <h3>Book List</h3>
      <ul>
        {books.map(b => (
          <li key={b._id}>
            {b.title} by {b.author} - ${b.price} ({b.stock} in stock)
            <button onClick={()=>deleteBook(b._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
