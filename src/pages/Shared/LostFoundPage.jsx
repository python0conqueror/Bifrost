import React, { useState, useEffect } from 'react';
import { Search, Plus, Package, MapPin, Calendar, CheckCircle2, ShieldAlert, Eye, Filter } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput, Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/feedback/Modal';
import { EmptyState } from '../../components/feedback/EmptyState';
import { lostFoundService } from '../../services/lostFoundService';
import { useToast } from '../../components/feedback/Toast';

export const LostFoundPage = () => {
  const [filterType, setFilterType] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [claimingItem, setClaimingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [claimNotes, setClaimNotes] = useState('');

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [type, setType] = useState('Lost');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const { addToast } = useToast();

  useEffect(() => {
    lostFoundService.getItems(filterType).then(setItems);
  }, [filterType]);

  const handleReport = async (e) => {
    e.preventDefault();
    if (!title || !location) {
      addToast('Please enter item title and location.', 'error');
      return;
    }
    await lostFoundService.reportItem({ title, category, type, location, description });
    addToast('Lost & Found report submitted to Security HQ.', 'success');
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    lostFoundService.getItems(filterType).then(setItems);
  };

  const handleConfirmClaim = () => {
    if (!claimingItem) return;
    try {
      const existingClaims = JSON.parse(localStorage.getItem('bifrost_claimed_items') || '[]');
      const newClaim = {
        id: `claim-${Date.now()}`,
        itemId: claimingItem.id,
        itemTitle: claimingItem.title,
        notes: claimNotes,
        date: new Date().toLocaleDateString(),
        status: 'Under Verification',
      };
      localStorage.setItem('bifrost_claimed_items', JSON.stringify([newClaim, ...existingClaims]));
      addToast(`Claim request for "${claimingItem.title}" submitted to Security Office!`, 'success');
      setClaimingItem(null);
      setClaimNotes('');
    } catch (e) {
      addToast('Failed to record claim request.', 'error');
    }
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.location.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-400" /> Campus Lost & Found Registry
          </h1>
          <p className="text-xs text-gray-400 mt-1">Report misplaced items, browse found property, or log claims at Security HQ</p>
        </div>
        <Button icon={Plus} onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-500">
          Report Lost / Found Item
        </Button>
      </Card>

      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder="Search items by name, description, location..."
          className="max-w-md"
        />

        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {['All', 'Lost', 'Found'].map((t) => (
            <Chip key={t} label={t} active={filterType === t} onClick={() => setFilterType(t)} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        <span className="text-xs text-gray-400 shrink-0">Category:</span>
        {['All', 'Electronics', 'Documents & IDs', 'Bags & Accessories', 'Personal Belongings'].map((c) => (
          <Chip key={c} label={c} active={categoryFilter === c} onClick={() => setCategoryFilter(c)} />
        ))}
      </div>

      {/* Items List */}
      {filteredItems.length === 0 ? (
        <EmptyState
          icon={Package}
          title="No Lost & Found Items"
          description={`No recorded registry items match "${search}".`}
          actionLabel="Clear Filters"
          onAction={() => { setSearch(''); setFilterType('All'); setCategoryFilter('All'); }}
        />
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <Badge variant={item.type === 'Found' ? 'success' : 'warning'}>{item.type}</Badge>
                  <Badge variant="purple">{item.category}</Badge>
                  <span className="text-xs font-semibold text-gray-300">Status: <strong className="text-blue-400">{item.status || 'Open'}</strong></span>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">Reported: {item.date}</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
                <p className="text-xs text-gray-400 mb-2">Location: <span className="text-gray-200">{item.location}</span></p>
                <p className="text-xs text-gray-300 leading-relaxed bg-gray-900/60 p-3 rounded-xl border border-white/5">{item.description}</p>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-white/5 pt-2 text-xs">
                <Button size="sm" variant="secondary" icon={Eye} onClick={() => setSelectedItem(item)}>
                  Item Details
                </Button>
                <Button size="sm" onClick={() => setClaimingItem(item)} className="bg-blue-600 hover:bg-blue-500">
                  Submit Claim Request
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Item Details Modal */}
      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem ? `Item Registry Record (#${selectedItem.id})` : 'Item Details'}
        footer={<Button onClick={() => setSelectedItem(null)}>Close</Button>}
      >
        {selectedItem && (
          <div className="space-y-3 text-xs text-gray-300">
            <h3 className="text-base font-bold text-white">{selectedItem.title}</h3>
            <div className="p-3 rounded-xl bg-gray-900 border border-white/10 space-y-1 font-mono">
              <p><strong className="text-white">Type:</strong> {selectedItem.type}</p>
              <p><strong className="text-white">Category:</strong> {selectedItem.category}</p>
              <p><strong className="text-white">Location:</strong> {selectedItem.location}</p>
              <p><strong className="text-white">Current Custody:</strong> Campus Security Main Desk</p>
            </div>
            <p className="p-3 rounded-xl bg-black/40 border border-white/5 text-gray-300 leading-relaxed">
              {selectedItem.description}
            </p>
          </div>
        )}
      </Modal>

      {/* Submit Claim Modal */}
      <Modal
        isOpen={!!claimingItem}
        onClose={() => setClaimingItem(null)}
        title="Submit Lost Property Claim Request"
        footer={<Button onClick={handleConfirmClaim} className="bg-blue-600 hover:bg-blue-500">Confirm Claim Request</Button>}
      >
        {claimingItem && (
          <div className="space-y-3 text-xs">
            <p className="text-gray-300">Item: <strong className="text-white">{claimingItem.title}</strong></p>
            <Textarea
              label="Proof of Ownership & Unique Details"
              value={claimNotes}
              onChange={(e) => setClaimNotes(e.target.value)}
              placeholder="Describe serial numbers, phone wallpaper, internal contents, or marks to verify ownership..."
            />
            <p className="text-amber-300 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
              Security Notice: Claims must be verified in person at Security HQ with student/faculty ID.
            </p>
          </div>
        )}
      </Modal>

      {/* Report Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Report Misplaced or Found Item"
        footer={<Button onClick={handleReport} className="bg-blue-600 hover:bg-blue-500">Submit Report</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input label="Item Name / Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Blue Hydro Flask Water Bottle" />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Report Type" value={type} onChange={setType} options={[{ label: 'I Lost an Item', value: 'Lost' }, { label: 'I Found an Item', value: 'Found' }]} />
            <Select label="Category" value={category} onChange={setCategory} options={[{ label: 'Electronics', value: 'Electronics' }, { label: 'Documents & IDs', value: 'Documents & IDs' }, { label: 'Bags & Accessories', value: 'Bags & Accessories' }, { label: 'Personal Belongings', value: 'Personal Belongings' }]} />
          </div>
          <Input label="Location (Where lost or found)" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Science Bldg Room 204" />
          <Textarea label="Item Description & Unique Identifiers" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide distinguishing marks, stickers, color..." />
        </form>
      </Modal>
    </div>
  );
};

export default LostFoundPage;
