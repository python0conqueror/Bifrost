import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Check, Bookmark, Eye, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { SearchInput } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Tabs } from '../../components/ui/Tabs';
import { SkeletonList } from '../../components/feedback/Skeleton';
import { EmptyState } from '../../components/feedback/EmptyState';
import { libraryService } from '../../services/library/libraryService';
import { libraryMockData } from '../../mockData/libraryData';
import { useToast } from '../../components/feedback/Toast';

export const LibraryPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [books, setBooks] = useState([]);
  const [myLoans, setMyLoans] = useState([]);
  const [borrowHistory, setBorrowHistory] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [activeTab, setActiveTab] = useState('catalog');
  const [selectedBook, setSelectedBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    setIsLoading(true);
    libraryService.getBooks(search, activeCategory).then((data) => {
      setBooks(data);
      setIsLoading(false);
    });
  }, [search, activeCategory]);

  useEffect(() => {
    libraryService.getMyLoans().then(setMyLoans);

    // Load persisted history & recently viewed from localStorage
    try {
      const hist = localStorage.getItem('bifrost_borrow_history');
      if (hist) setBorrowHistory(JSON.parse(hist));
      const recent = localStorage.getItem('bifrost_recently_viewed_books');
      if (recent) setRecentlyViewed(JSON.parse(recent));
    } catch (e) {
      console.warn(e);
    }
  }, []);

  const handleBookClick = (book) => {
    setSelectedBook(book);
    const updated = [book, ...recentlyViewed.filter((b) => b.id !== book.id)].slice(0, 5);
    setRecentlyViewed(updated);
    localStorage.setItem('bifrost_recently_viewed_books', JSON.stringify(updated));
  };

  const handleBorrow = (book) => {
    const newLoan = {
      id: `loan-${Date.now()}`,
      title: book.title,
      author: book.author,
      dueDate: new Date(Date.now() + 14 * 86400000).toLocaleDateString(),
      checkoutDate: new Date().toLocaleDateString(),
    };
    const updatedLoans = [newLoan, ...myLoans];
    setMyLoans(updatedLoans);
    const updatedHist = [newLoan, ...borrowHistory];
    setBorrowHistory(updatedHist);
    localStorage.setItem('bifrost_borrow_history', JSON.stringify(updatedHist));
    addToast(`"${book.title}" borrowed successfully! Due in 14 days.`, 'success');
    setSelectedBook(null);
  };

  const handleReserve = async (book) => {
    try {
      const res = await libraryService.reserveBook(book.id);
      addToast(res.message, 'success');
      setSelectedBook(null);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const tabs = [
    { id: 'catalog', label: 'Catalog Search' },
    { id: 'my-loans', label: `Active Loans (${myLoans.length})` },
    { id: 'history', label: `Borrow History (${borrowHistory.length})` },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-400" /> Central Library Catalog & Digital Archives
          </h1>
          <p className="text-xs text-gray-400 mt-1">Search 40,000+ textbooks, research papers, digital archives, and physical shelf holdings</p>
        </div>
      </Card>

      <Tabs tabs={tabs} activeTab={activeTab} onChangeTab={setActiveTab} />

      {activeTab === 'catalog' && (
        <div className="space-y-6">
          {/* Search & Filters Toolbar */}
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            <SearchInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder="Search by title, author, subject, ISBN..."
              className="max-w-md"
            />
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {libraryMockData.categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  active={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                />
              ))}
            </div>
          </div>

          {/* Recently Viewed Books Banner */}
          {recentlyViewed.length > 0 && !search && (
            <div className="p-3 rounded-2xl bg-gray-900/80 border border-white/10 space-y-2">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                <Eye className="w-3 h-3 text-blue-400" /> Recently Viewed Books
              </span>
              <div className="flex flex-wrap gap-2">
                {recentlyViewed.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBook(b)}
                    className="px-2.5 py-1 rounded-xl bg-black/40 border border-white/10 text-xs text-gray-300 hover:text-white hover:border-blue-400/40"
                  >
                    📖 {b.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading or Books Grid */}
          {isLoading ? (
            <SkeletonList items={6} />
          ) : books.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No Library Books Found"
              description={`No catalog matches for "${search}" in category ${activeCategory}.`}
              actionLabel="Clear Search Filter"
              onAction={() => { setSearch(''); setActiveCategory('All'); }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {books.map((book) => (
                <Card key={book.id} className="flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="purple">{book.category}</Badge>
                      <Badge variant={book.copiesAvailable > 0 ? 'success' : 'danger'}>
                        {book.copiesAvailable > 0 ? `${book.copiesAvailable} Available` : 'All Checked Out'}
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">{book.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">Author: <span className="text-gray-200">{book.author}</span></p>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">Location: {book.location}</p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                    <Button
                      size="sm"
                      onClick={() => handleBookClick(book)}
                      className="w-full bg-blue-600 hover:bg-blue-500"
                    >
                      View Details & Reserve
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-loans' && (
        <div className="space-y-4">
          {myLoans.length === 0 ? (
            <EmptyState
              icon={Bookmark}
              title="No Active Book Loans"
              description="You have no books currently checked out from the library."
              actionLabel="Explore Catalog"
              onAction={() => setActiveTab('catalog')}
            />
          ) : (
            myLoans.map((loan) => (
              <Card key={loan.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">{loan.title}</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Author: {loan.author} • Due Date: <span className="text-amber-400 font-mono font-bold">{loan.dueDate}</span></p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => addToast(`Loan renewed for ${loan.title}!`, 'success')}>
                  Renew Loan
                </Button>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4">
          {borrowHistory.length === 0 ? (
            <EmptyState
              icon={Layers}
              title="No Past Borrow History"
              description="Your borrowing logs will appear here after checking out textbooks."
            />
          ) : (
            borrowHistory.map((hist, idx) => (
              <Card key={idx} className="flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{hist.title}</h4>
                  <p className="text-gray-400">Author: {hist.author} • Checked out on {hist.checkoutDate}</p>
                </div>
                <Badge variant="neutral">Returned</Badge>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Book Details & Action Modal */}
      <Modal
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
        title={selectedBook ? `Library Book Details (${selectedBook.category})` : 'Book Details'}
        footer={
          selectedBook && (
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => setSelectedBook(null)}>Cancel</Button>
              <Button onClick={() => handleBorrow(selectedBook)} className="bg-emerald-600 hover:bg-emerald-500">
                Borrow Book
              </Button>
              <Button onClick={() => handleReserve(selectedBook)} className="bg-blue-600 hover:bg-blue-500">
                Reserve Pickup
              </Button>
            </div>
          )
        }
      >
        {selectedBook && (
          <div className="space-y-4 text-xs text-gray-300">
            <div>
              <h3 className="text-lg font-bold text-white">{selectedBook.title}</h3>
              <p className="text-gray-400">Written by <strong className="text-white">{selectedBook.author}</strong></p>
            </div>

            <div className="p-3 rounded-2xl bg-gray-900 border border-white/10 grid grid-cols-2 gap-2 font-mono">
              <div><span className="text-gray-500">Shelf Location:</span> <p className="text-blue-400 font-bold">{selectedBook.location}</p></div>
              <div><span className="text-gray-500">Copies Available:</span> <p className="text-emerald-400 font-bold">{selectedBook.copiesAvailable} / {selectedBook.totalCopies || 6}</p></div>
              <div><span className="text-gray-500">Subject Category:</span> <p className="text-purple-400 font-bold">{selectedBook.category}</p></div>
              <div><span className="text-gray-500">Format:</span> <p className="text-gray-200">Hardcover / eBook</p></div>
            </div>

            <p className="leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5 text-gray-300">
              {selectedBook.description || 'Comprehensive textbook for university coursework and research projects in computer science and technology.'}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default LibraryPage;
