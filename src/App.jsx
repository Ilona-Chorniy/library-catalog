import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Navbar />

      <main>
        <SearchBar />
        <CategoryFilter />
        <BookList />
      </main>

      <Footer />
    </>
  );
}

export default App;