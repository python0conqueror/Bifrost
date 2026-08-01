import { prisma } from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

const mockBooks = [
  { id: 'book-1', title: 'Artificial Intelligence: A Modern Approach', author: 'Stuart Russell & Peter Norvig', isbn: '978-0134610993', category: 'Computer Science', shelf: 'AI-201', floor: 3, totalCopies: 5, availableCopies: 3, status: 'AVAILABLE', createdAt: new Date() },
  { id: 'book-2', title: 'Design Patterns: Elements of Reusable Object-Oriented Software', author: 'Erich Gamma et al.', isbn: '978-0201633610', category: 'Software Engineering', shelf: 'SE-104', floor: 2, totalCopies: 3, availableCopies: 1, status: 'AVAILABLE', createdAt: new Date() },
  { id: 'book-3', title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '978-0262033848', category: 'Computer Science', shelf: 'CS-302', floor: 3, totalCopies: 4, availableCopies: 0, status: 'BORROWED', createdAt: new Date() },
];

export const LibraryService = {
  async getBooks({ page = 1, limit = 10, search = '', category = 'All', isbn }) {
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 10;
    const skip = (pageNum - 1) * limitNum;

    try {
      if (prisma) {
        const where = {
          ...(isbn ? { isbn } : {}),
          ...(category && category !== 'All' ? { category } : {}),
          ...(search
            ? {
                OR: [
                  { title: { contains: search, mode: 'insensitive' } },
                  { author: { contains: search, mode: 'insensitive' } },
                  { isbn: { contains: search, mode: 'insensitive' } },
                ],
              }
            : {}),
        };

        const [books, total] = await Promise.all([
          prisma.book.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            skip,
            take: limitNum,
          }),
          prisma.book.count({ where }),
        ]);

        return { books, meta: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) || 1 } };
      }
    } catch {
      // Fallback
    }

    let filtered = [...mockBooks];
    if (category && category !== 'All') filtered = filtered.filter((b) => b.category === category);
    if (isbn) filtered = filtered.filter((b) => b.isbn === isbn);
    if (search) {
      filtered = filtered.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()) || b.isbn.includes(search));
    }
    const total = filtered.length;
    const books = filtered.slice(skip, skip + limitNum);
    return { books, meta: { total, page: pageNum, limit: limitNum, totalPages: 1 } };
  },

  async getBookById(id) {
    try {
      if (prisma) {
        const book = await prisma.book.findUnique({ where: { id } });
        if (book) return book;
      }
    } catch {
      // Fallback
    }

    const found = mockBooks.find((b) => b.id === id);
    if (!found) throw new ApiError(404, 'Book not found in catalog');
    return found;
  },

  async createBook({ title, author, isbn, category, shelf, floor, totalCopies }) {
    if (!title || !author || !isbn) {
      throw new ApiError(400, 'Title, author, and ISBN are required.');
    }
    const total = parseInt(totalCopies, 10) || 1;

    try {
      if (prisma) {
        const existing = await prisma.book.findUnique({ where: { isbn } });
        if (existing) throw new ApiError(400, `Book with ISBN ${isbn} already exists.`);

        return await prisma.book.create({
          data: {
            title,
            author,
            isbn,
            category: category || 'General',
            shelf: shelf || 'A-1',
            floor: parseInt(floor, 10) || 1,
            totalCopies: total,
            availableCopies: total,
            status: 'AVAILABLE',
          },
        });
      }
    } catch (err) {
      if (err instanceof ApiError) throw err;
    }

    const existingMock = mockBooks.find((b) => b.isbn === isbn);
    if (existingMock) throw new ApiError(400, `Book with ISBN ${isbn} already exists.`);

    const newBook = {
      id: `book-${Date.now()}`,
      title,
      author,
      isbn,
      category: category || 'General',
      shelf: shelf || 'A-1',
      floor: parseInt(floor, 10) || 1,
      totalCopies: total,
      availableCopies: total,
      status: 'AVAILABLE',
      createdAt: new Date(),
    };
    mockBooks.push(newBook);
    return newBook;
  },

  async updateBook(id, updateData) {
    try {
      if (prisma) {
        return await prisma.book.update({ where: { id }, data: updateData });
      }
    } catch {
      // Fallback
    }

    const index = mockBooks.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Book not found');
    mockBooks[index] = { ...mockBooks[index], ...updateData };
    return mockBooks[index];
  },

  async deleteBook(id) {
    try {
      if (prisma) {
        return await prisma.book.delete({ where: { id } });
      }
    } catch {
      // Fallback
    }

    const index = mockBooks.findIndex((b) => b.id === id);
    if (index === -1) throw new ApiError(404, 'Book not found');
    const [deleted] = mockBooks.splice(index, 1);
    return deleted;
  },

  async borrowBook(id, userId) {
    const book = await this.getBookById(id);
    if (book.availableCopies <= 0) {
      throw new ApiError(400, `Cannot borrow "${book.title}": No available copies in stock.`);
    }

    const nextAvailable = book.availableCopies - 1;
    const nextStatus = nextAvailable === 0 ? 'BORROWED' : 'AVAILABLE';

    try {
      if (prisma) {
        return await prisma.book.update({
          where: { id },
          data: { availableCopies: nextAvailable, status: nextStatus },
        });
      }
    } catch {
      // Fallback
    }

    book.availableCopies = nextAvailable;
    book.status = nextStatus;
    return book;
  },

  async returnBook(id, userId) {
    const book = await this.getBookById(id);
    if (book.availableCopies >= book.totalCopies) {
      throw new ApiError(400, `All copies of "${book.title}" are already in the library.`);
    }

    const nextAvailable = book.availableCopies + 1;

    try {
      if (prisma) {
        return await prisma.book.update({
          where: { id },
          data: { availableCopies: nextAvailable, status: 'AVAILABLE' },
        });
      }
    } catch {
      // Fallback
    }

    book.availableCopies = nextAvailable;
    book.status = 'AVAILABLE';
    return book;
  },

  async reserveBook(id, userId) {
    const book = await this.getBookById(id);
    if (book.availableCopies <= 0) {
      throw new ApiError(400, `Cannot reserve "${book.title}": Zero copies available.`);
    }

    return { book, reservationId: `res-${Date.now()}`, reservedFor: userId, status: 'RESERVED' };
  },
};
