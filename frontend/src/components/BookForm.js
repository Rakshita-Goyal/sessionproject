import React, { useState } from 'react';
import API from '../api';

export default function BookForm({ onAdded }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

  const submit = async e => {
    e.preventDefault();
    await API.post('/books', { title, author, price, stock });
    setTitle(''); setAuthor(''); setPrice(''); setStock('');
    onAdded();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
      <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
      <input placeholder="Stock" value={stock} onChange={e=>setStock(e.target.value)} />
      <button type="submit">Add Book</button>
    </form>
  );
}
