
const STORAGE_KEY = "library_books";

// Отримання книг із localStorage
export function getStoredBooks() {
  try {
    const storedBooks = localStorage.getItem(STORAGE_KEY);

    return storedBooks ? JSON.parse(storedBooks) : [];
  } catch (error) {
    console.error("Помилка отримання книг:", error);
    return [];
  }
}

// Збереження книг у localStorage
export function saveBooks(books) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    return true;
  } catch (error) {
    console.error("Помилка збереження книг:", error);
    return false;
  }
}

// Видалення всіх збережених книг
export function clearStoredBooks() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error("Помилка очищення сховища:", error);
    return false;
  }
}








