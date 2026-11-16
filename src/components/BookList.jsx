
import BookCard from "./BookCard";

const books = [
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
  },
   {
    id: 5,
    title: "Гордість і упередження",
    author: "Джейн Остін",
    category: "Романтика",
    year: 2023,
    cover: "cover-brown",
    description: "Історія кохання, характерів і суспільних умовностей."
  }
];

function BookList() {
  return (
    <section>
      <h2>Колекція старовинної бібліотеки</h2>

      <div className="book-list">
        {books.map((book, index) => (
          <div
            className="book-item"
            key={book.id}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <BookCard
              title={book.title}
              author={book.author}
              category={book.category}
              year={book.year}
              cover={book.cover}
              description={book.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default BookList;
