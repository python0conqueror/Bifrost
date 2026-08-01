import React, { useState } from 'react';
import { Layers, Plus, Search, Server, Cpu, Database, CheckCircle, AlertTriangle, Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Table, TableRow, TableCell } from '../../components/data/Table';
import { Modal } from '../../components/feedback/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { useToast } from '../../components/feedback/Toast';

export const AdminResourcesPage = () => {
  const { addToast } = useToast();

  const [resources, setResources] = useState([
    { id: 'res-1', name: 'High-Performance GPU Cluster 01', category: 'Equipment', location: 'Innovation Hub L2', status: 'Operational', capacity: '8x RTX 4090', health: 'Optimal' },
    { id: 'res-2', name: 'VR Simulation Pod Room 204', category: 'Labs', location: 'Engineering Block L3', status: 'Operational', capacity: '12 Users', health: 'Optimal' },
    { id: 'res-3', name: '4K Laser Projection Hall A', category: 'Rooms', location: 'Main Auditorium', status: 'Maintenance', capacity: '1,200 Seats', health: 'Repair Needed' },
    { id: 'res-4', name: '3D Printers Array (Prusa i3)', category: 'Equipment', location: 'Student Maker Lab', status: 'Operational', capacity: '6 Units', health: 'Optimal' },
    { id: 'res-5', name: 'Quantum Computing Testbed', category: 'Labs', location: 'Science Wing L4', status: 'Operational', capacity: '5 Qubits', health: 'Optimal' },
  ]);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [resName, setResName] = useState('');
  const [resCategory, setResCategory] = useState('Equipment');
  const [resLocation, setResLocation] = useState('');
  const [resCapacity, setResCapacity] = useState('');

  const filteredResources = resources.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.location.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || r.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  const handleAddResource = (e) => {
    e.preventDefault();
    if (!resName || !resLocation) {
      addToast('Name and location are required.', 'error');
      return;
    }
    const newRes = {
      id: `res-${Date.now()}`,
      name: resName,
      category: resCategory,
      location: resLocation,
      capacity: resCapacity || 'N/A',
      status: 'Operational',
      health: 'Optimal',
    };
    setResources([newRes, ...resources]);
    addToast(`Resource "${resName}" registered successfully.`, 'success');
    setIsAddModalOpen(false);
    setResName('');
    setResLocation('');
    setResCapacity('');
  };

  const handleDeleteResource = (id, name) => {
    setResources((prev) => prev.filter((r) => r.id !== id));
    addToast(`Resource "${name}" removed.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-purple-400" /> Campus Infrastructure & Resource Inventory
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage laboratory equipment, high-performance computing clusters, and specialized facility hardware</p>
        </div>
        <Button icon={Plus} onClick={() => setIsAddModalOpen(true)} className="bg-purple-600 hover:bg-purple-500">
          Register Resource
        </Button>
      </Card>

      {/* Toolbar Filter */}
      <Card className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search equipment, labs, or rooms..."
            className="w-full bg-gray-900 text-white text-xs border border-white/10 rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-purple-500/50"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Category:</span>
          {['All', 'Equipment', 'Labs', 'Rooms'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all ${
                categoryFilter === cat ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-900 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Card>

      {/* Resource Table */}
      <Card space-y-4>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Server className="w-4 h-4 text-purple-400" /> Equipment & Lab Inventory ({filteredResources.length})
        </h3>

        <Table headers={['Resource Name', 'Category', 'Campus Location', 'Capacity / Specs', 'Status', 'Actions']}>
          {filteredResources.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-bold text-white">{r.name}</TableCell>
              <TableCell>
                <Badge variant={r.category === 'Equipment' ? 'info' : r.category === 'Labs' ? 'purple' : 'neutral'}>
                  {r.category}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-gray-300">{r.location}</TableCell>
              <TableCell className="font-mono text-xs text-purple-300">{r.capacity}</TableCell>
              <TableCell>
                <span className={`text-xs font-semibold ${r.status === 'Operational' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  ● {r.status}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <button
                  onClick={() => handleDeleteResource(r.id, r.name)}
                  title="Remove Resource"
                  className="p-1.5 rounded-lg border border-white/10 hover:bg-rose-500/20 text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      {/* Add Resource Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Campus Resource"
        footer={<Button onClick={handleAddResource} className="bg-purple-600 hover:bg-purple-500">Register</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input label="Resource Name" value={resName} onChange={(e) => setResName(e.target.value)} placeholder="e.g. HPC Node 04" />
          <Select label="Category" value={resCategory} onChange={setResCategory} options={[{ label: 'Equipment', value: 'Equipment' }, { label: 'Labs', value: 'Labs' }, { label: 'Rooms', value: 'Rooms' }]} />
          <Input label="Campus Location" value={resLocation} onChange={(e) => setResLocation(e.target.value)} placeholder="e.g. Innovation Hub L3" />
          <Input label="Capacity / Specifications" value={resCapacity} onChange={(e) => setResCapacity(e.target.value)} placeholder="e.g. 16x A100 GPUs / 30 Seats" />
        </form>
      </Modal>
    </div>
  );
};

export default AdminResourcesPage;
