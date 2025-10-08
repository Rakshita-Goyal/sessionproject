const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  price: { type: Number },
  stock: { type: Number, default: 1 }
});

module.exports = mongoose.model('Book', BookSchema);
