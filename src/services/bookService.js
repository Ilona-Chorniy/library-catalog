
const API_URL = "https://openlibrary.org/search.json";

export async function searchBooks(query) {
  const normalizedQuery = query.trim();

  if (!normalizedQuery) {
    return [];
  }
  try {
    const params = new URLSearchParams({
      q: normalizedQuery,
      limit: "12",
      fields: "key,title,author_name,first_publish_year,cover_i",
    });
    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
      throw new Error("Не вдалося отримати дані з Open Library.");
    }
    const data = await response.json();
    return data.docs.map((book) => ({
      id: book.key,
      title: book.title || "Назва невідома",
      author: book.author_name?.[0] || "Автор невідомий",
      year: book.first_publish_year || "Рік невідомий",
      coverUrl: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
    }));
  } catch (error) {
    console.error("Помилка пошуку книг:", error);
    throw error;
  }
}




