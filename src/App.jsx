
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import { getStoredBooks, saveBooks } from "./services/storageService";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Favorites from "./pages/Favorites";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import BookDetails from "./pages/BookDetails";
import NotFound from "./pages/NotFound";

// Початкові книги бібліотеки
const initialBooks = [
  {
    id: 1,
    title: "Кобзар",
    author: "Тарас Шевченко",
    category: "Поезія",
    year: 2020,
    cover: "cover-burgundy",
    description: "Безсмертна збірка української поезії."
  },
  {
    id: 2,
    title: "Франкенштейн",
    author: "Мері Шеллі",
    category: "Готика",
    year: 2022,
    cover: "cover-green",
    description: "Таємнича історія про науку та людську природу."
  },
  {
    id: 3,
    title: "Дракула",
    author: "Брем Стокер",
    category: "Жахи",
    year: 2021,
    cover: "cover-black",
    description: "Класичний готичний роман про легендарного вампіра."
  },
  {
    id: 4,
    title: "Гордість і упередження",
    author: "Джейн Остін",
    category: "Романтика",
    year: 2023,
    cover: "cover-brown",
    description: "Історія кохання, характерів і суспільних умовностей."
  }
];

function App() {
  // Початкове завантаження книг зі сховища
  const [books, setBooks] = useState(() => {
    const storedBooks = getStoredBooks();

    return storedBooks.length > 0
      ? storedBooks
      : initialBooks;
  });

  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Усі");

  // Автоматичне збереження книг
  useEffect(() => {
    saveBooks(books);
  }, [books]);

  // Керування обраними книгами
  const toggleFavorite = (bookId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(bookId)
        ? prevFavorites.filter((id) => id !== bookId)
        : [...prevFavorites, bookId]
    );
  };

  // Додавання книги
  const addBook = (newBook) => {
    setBooks((prevBooks) => [...prevBooks, newBook]);
  };

  // Редагування книги
  const editBook = (updatedBook) => {
    setBooks((prevBooks) =>
      prevBooks.map((book) =>
        book.id === updatedBook.id
          ? { ...book, ...updatedBook }
          : book
      )
    );
  };

  // Видалення книги
  const deleteBook = (bookId) => {
    setBooks((prevBooks) =>
      prevBooks.filter((book) => book.id !== bookId)
    );

    setFavorites((prevFavorites) =>
      prevFavorites.filter((id) => id !== bookId)
    );
  };

  return (
    <>
      <Header />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home books={books} />}
        />

        <Route
          path="/catalog"
          element={
            <Catalog
              books={books}
              favorites={favorites}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              addBook={addBook}
              toggleFavorite={toggleFavorite}
              deleteBook={deleteBook}
              editBook={editBook}
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              books={books}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              deleteBook={deleteBook}
              editBook={editBook}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contacts"
          element={<Contacts />}
        />

        <Route
          path="/book/:id"
          element={<BookDetails books={books} />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;











