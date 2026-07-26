import React, { useState, useEffect } from 'react';
import { Search, BookOpen, Clock, Check, Plus, Bookmark } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input, SearchInput } from '../../components/ui/Input';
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
  }, []);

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
    { id: 'my-loans', label: `My Borrowed Books (${myLoans.length})` },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-blue-400" /> Central Library Catalog & Reservations
          </h1>
          <p className="text-xs text-gray-400 mt-1">Search digital archives, check physical shelf availability, and reserve study pods</p>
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
              placeholder="Search books, authors, ISBN..."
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
                        {book.copiesAvailable > 0 ? `${book.copiesAvailable} Available` : 'All Borrowed'}
                      </Badge>
                    </div>

                    <h3 className="text-base font-bold text-white">{book.title}</h3>
                    <p className="text-xs text-gray-400">Author: <span className="text-gray-200">{book.author}</span></p>
                    <p className="text-xs text-gray-500 mt-1 font-mono">Location: {book.location}</p>
                  </div>

                  <Button
                    size="sm"
                    disabled={book.copiesAvailable === 0}
                    onClick={() => setSelectedBook(book)}
                    className="w-full mt-2"
                  >
                    {book.copiesAvailable > 0 ? 'Reserve for Pickup' : 'Join Waitlist'}
                  </Button>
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
              title="No Active Loans"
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

      {/* Reservation Modal */}
      <Modal
        isOpen={!!selectedBook}
        onClose={() => setSelectedBook(null)}
        title="Confirm Library Reservation"
        footer={
          <Button onClick={() => handleReserve(selectedBook)}>
            Confirm Pickup Reservation
          </Button>
        }
      >
        {selectedBook && (
          <div className="space-y-3 text-xs">
            <p className="text-gray-300">You are reserving: <strong className="text-white">{selectedBook.title}</strong> by {selectedBook.author}.</p>
            <p className="text-gray-400">Pickup Location: <strong className="text-blue-400">{selectedBook.location}</strong></p>
            <p className="text-amber-300 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
              Note: Reserved books will be held at the Central Library Circulation Desk for 24 hours.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default LibraryPage;
