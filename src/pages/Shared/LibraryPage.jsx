import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Bookmark, CheckCircle2, Info } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, SearchInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Tabs } from '../../components/ui/Tabs';
import { libraryService } from '../../services/library/libraryService';
import { libraryMockData } from '../../mockData/libraryData';
import { useToast } from '../../components/feedback/Toast';

export const LibraryPage = () => {
  const [activeTab, setActiveTab] = useState('catalog');
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);

  const { addToast } = useToast();

  useEffect(() => {
    fetchBooks();
  }, [category, searchQuery]);

  useEffect(() => {
    libraryService.getMyLoans().then(setLoans);
  }, []);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const data = await libraryService.getBooks(searchQuery, category);
      setBooks(data);
    } finally {
      setLoading(false);
    }
  };

  const handleReserve = async (book) => {
    try {
      const res = await libraryService.reserveBook(book.id);
      addToast(res.message, 'success');
      setSelectedBook(null);
      fetchBooks();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-400" /> Digital Library Catalog
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Search physical books, check shelf availability, and manage digital loans
          </p>
        </div>
        <Tabs
          tabs={[
            { id: 'catalog', label: 'Catalog Search', icon: Search, count: books.length },
            { id: 'loans', label: 'My Active Loans', icon: Bookmark, count: loans.length },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </Card>

      {activeTab === 'catalog' ? (
        <>
          {/* Controls & Search */}
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Search books by title, author, or ISBN..."
              className="max-w-md"
            />
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto py-1">
              {libraryMockData.categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  active={category === cat}
                  onClick={() => setCategory(cat)}
                />
              ))}
            </div>
          </div>

          {/* Book Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {books.map((book) => (
              <Card key={book.id} hover onClick={() => setSelectedBook(book)} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="purple">{book.category}</Badge>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${book.available > 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                      {book.available > 0 ? `${book.available} / ${book.total} Available` : 'All Out on Loan'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{book.title}</h3>
                  <p className="text-xs text-gray-400 mb-2">By {book.authors}</p>
                  <p className="text-xs text-gray-300 line-clamp-2 mb-3">{book.description}</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-gray-400">
                  <span>📍 {book.location}</span>
                  <span className="text-blue-400 font-bold hover:underline">View & Reserve →</span>
                </div>
              </Card>
            ))}
          </div>
        </>
      ) : (
        /* My Loans View */
        <Card className="space-y-4">
          <h3 className="text-base font-bold text-white">Active Borrowed Books</h3>
          <div className="space-y-3">
            {loans.map((loan) => (
              <div key={loan.id} className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{loan.title}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Due Date: <span className="text-amber-400 font-mono font-semibold">{loan.dueDate}</span></p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="success">Active Loan</Badge>
                  <Button size="sm" variant="secondary" onClick={() => addToast(`Renewed "${loan.title}" for 14 extra days!`, 'success')}>
                    Renew
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Book Details & Reservation Modal */}
      {selectedBook && (
        <Modal
          isOpen={Boolean(selectedBook)}
          onClose={() => setSelectedBook(null)}
          title="Book Details & Reservation"
          footer={
            <Button
              disabled={selectedBook.available <= 0}
              onClick={() => handleReserve(selectedBook)}
            >
              {selectedBook.available > 0 ? 'Reserve Instant Pickup' : 'Join Waitlist'}
            </Button>
          }
        >
          <div className="space-y-3 text-xs">
            <h3 className="text-lg font-bold text-white">{selectedBook.title}</h3>
            <p className="text-gray-400">Author(s): {selectedBook.authors}</p>
            <p className="text-gray-400">ISBN: <span className="font-mono text-gray-200">{selectedBook.isbn}</span></p>
            <div className="p-3 rounded-xl bg-gray-900 border border-white/10 space-y-1">
              <p className="font-semibold text-gray-200">Shelf Location:</p>
              <p className="text-blue-400 font-bold">{selectedBook.location}</p>
            </div>
            <p className="text-gray-300 leading-relaxed pt-2">{selectedBook.description}</p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default LibraryPage;
