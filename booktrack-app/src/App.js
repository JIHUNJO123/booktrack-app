import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import AddBookForm from './components/AddBookForm';

function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormVisible, setIsFormVisible] = useState(false);

  // Fetch books from API on component mount
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('http://localhost:3001/books');
        const booksData = await response.json();
        setBooks(booksData);
      } catch (error) {
        console.error('Error fetching books:', error);
      }
    };

    fetchBooks();
  }, []);

  // Handle adding a new book
  const handleAddBook = async (newBookData) => {
    try {
      const response = await fetch('http://localhost:3001/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newBookData),
      });
      
      const addedBook = await response.json();
      setBooks(prevBooks => [...prevBooks, addedBook]);
    } catch (error) {
      console.error('Error adding book:', error);
    }
  };

  // Handle updating book status
  const handleStatusUpdate = async (bookId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:3001/books/${bookId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });
      
      const updatedBook = await response.json();
      setBooks(prevBooks => 
        prevBooks.map(book => 
          book.id === bookId ? updatedBook : book
        )
      );
    } catch (error) {
      console.error('Error updating book status:', error);
    }
  };

  // Filter books based on search term
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header onAddNewBookClick={() => setIsFormVisible(true)} />
      <main>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        {isFormVisible && (
          <AddBookForm
            onAddBook={handleAddBook}
            onCloseForm={() => setIsFormVisible(false)}
          />
        )}
        <BookList books={filteredBooks} onStatusUpdate={handleStatusUpdate} />
      </main>
    </div>
  );
}

export default App;
