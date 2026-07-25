import { libraryMockData } from '../../mockData/libraryData';

export const libraryService = {
  async getBooks(query = '', category = 'All') {
    await new Promise((r) => setTimeout(r, 200));
    let result = libraryMockData.books;
    if (category !== 'All') {
      result = result.filter((b) => b.category === category);
    }
    if (query) {
      const q = query.toLowerCase();
      result = result.filter((b) => b.title.toLowerCase().includes(q) || b.authors.toLowerCase().includes(q));
    }
    return result;
  },

  async getMyLoans() {
    return libraryMockData.myLoans;
  },

  async reserveBook(bookId) {
    await new Promise((r) => setTimeout(r, 400));
    const book = libraryMockData.books.find((b) => b.id === bookId);
    if (!book) throw new Error('Book not found');
    if (book.available <= 0) throw new Error('No copies available for immediate checkout.');
    book.available -= 1;
    return { success: true, message: `Reserved "${book.title}". Pickup at ${book.location}.` };
  },
};
