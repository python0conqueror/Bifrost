import React, { useState, useEffect } from 'react';
import { Search, Plus, Package, MapPin, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { lostFoundService } from '../../services/lostFoundService';
import { useToast } from '../../components/feedback/Toast';

export const LostFoundPage = () => {
  const [filterType, setFilterType] = useState('All');
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    addToast('Lost & Found report submitted for admin review.', 'success');
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    lostFoundService.getItems(filterType).then(setItems);
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-400" /> Campus Lost & Found Registry
          </h1>
          <p className="text-xs text-gray-400 mt-1">Report misplaced items or claim found belongings at campus security</p>
        </div>
        <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
          Report Lost / Found Item
        </Button>
      </Card>

      {/* Filter Bar */}
      <div className="flex items-center gap-1.5">
        {['All', 'Lost', 'Found'].map((t) => (
          <Chip key={t} label={t} active={filterType === t} onClick={() => setFilterType(t)} />
        ))}
      </div>

      {/* Items List */}
      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.id} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <Badge variant={item.type === 'Found' ? 'success' : 'warning'}>{item.type}</Badge>
                <Badge variant="purple">{item.category}</Badge>
              </div>
              <span className="text-[10px] text-gray-500 font-mono">Reported: {item.date}</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-gray-400 mb-2">Location: <span className="text-gray-200">{item.location}</span></p>
              <p className="text-xs text-gray-300 leading-relaxed bg-gray-900/60 p-3 rounded-xl border border-white/5">{item.description}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-2 text-xs">
              <span className="text-gray-400">Status: <strong className="text-blue-400">{item.status}</strong></span>
              <Button size="sm" variant="secondary" onClick={() => addToast(`Claim request logged for ${item.title}.`, 'info')}>
                Submit Claim
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Report Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Report Misplaced or Found Item"
        footer={<Button onClick={handleReport}>Submit Report</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input label="Item Name / Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Blue Hydro Flask Water Bottle" />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Report Type" value={type} onChange={setType} options={[{ label: 'I Lost an Item', value: 'Lost' }, { label: 'I Found an Item', value: 'Found' }]} />
            <Select label="Category" value={category} onChange={setCategory} options={[{ label: 'Electronics', value: 'Electronics' }, { label: 'Bags & Accessories', value: 'Bags & Accessories' }, { label: 'Personal Belongings', value: 'Personal Belongings' }]} />
          </div>
          <Input label="Location (Where lost or found)" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Science Bldg Room 204" />
          <Textarea label="Item Description & Unique Identifiers" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide distinguishing marks, stickers, color..." />
        </form>
      </Modal>
    </div>
  );
};

export default LostFoundPage;
