import React, { useState, useEffect } from 'react';
import { AlertTriangle, Plus, CheckCircle2, Clock, Upload, Trash2, CheckSquare } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { complaintService } from '../../services/complaints/complaintService';
import { complaintMockData } from '../../mockData/complaintData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';

export const ComplaintsPage = () => {
  const { user, role } = useAuth();
  const isAdmin = user?.role === 'admin' || role === 'admin';

  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [tickets, setTickets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [selectedCat, setSelectedCat] = useState('HVAC / Air Conditioning');
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');

  const { addToast } = useToast();

  useEffect(() => {
    fetchTickets();
  }, [category, status]);

  const fetchTickets = async () => {
    const data = await complaintService.getTickets(category, status);
    setTickets(data);
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      addToast('Please fill out the ticket title and description.', 'error');
      return;
    }

    try {
      const ticket = await complaintService.createTicket({
        title,
        category: selectedCat,
        location,
        priority,
        description,
        reportedBy: user?.name || 'Campus Member',
      });
      addToast(`Ticket #${ticket.id} submitted to Campus Facilities!`, 'success');
      setIsModalOpen(false);
      setTitle('');
      setDescription('');
      fetchTickets();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleToggleResolve = (id) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          const nextStatus = t.status === 'Resolved' ? 'In Progress' : 'Resolved';
          addToast(`Ticket #${id} status changed to ${nextStatus}.`, 'info');
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );
  };

  const handleDeleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
    addToast(`Ticket #${id} removed.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <AlertTriangle className="w-6 h-6 text-orange-400" /> Campus Maintenance & Issue Tracker
          </h1>
          <p className="text-xs text-gray-400 mt-1">Report HVAC failures, IT outages, security alerts, and facilities tickets</p>
        </div>
        <Button icon={Plus} onClick={() => setIsModalOpen(true)}>
          Report New Issue
        </Button>
      </Card>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {complaintMockData.categories.map((cat) => (
            <Chip key={cat} label={cat} active={category === cat} onClick={() => setCategory(cat)} />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {complaintMockData.statuses.map((st) => (
            <Chip key={st} label={st} active={status === st} onClick={() => setStatus(st)} />
          ))}
        </div>
      </div>

      {/* Ticket Cards Grid */}
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-gray-400">{ticket.id}</span>
                <Badge variant={ticket.priority === 'Critical' ? 'danger' : ticket.priority === 'High' ? 'warning' : 'info'}>
                  {ticket.priority} Priority
                </Badge>
                <Badge variant="purple">{ticket.category}</Badge>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">Status:</span>
                <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase border ${ticket.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                  {ticket.status}
                </span>
                {isAdmin && (
                  <div className="flex items-center gap-1.5 ml-2">
                    <button
                      onClick={() => handleToggleResolve(ticket.id)}
                      className="p-1 rounded bg-white/5 border border-white/10 hover:bg-white/10 text-emerald-400"
                      title="Toggle Resolve / Reopen"
                    >
                      <CheckSquare className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteTicket(ticket.id)}
                      className="p-1 rounded bg-white/5 border border-white/10 hover:bg-rose-500/20 text-rose-400"
                      title="Delete Ticket"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-1">{ticket.title}</h3>
              <p className="text-xs text-gray-400 mb-2">Location: <span className="text-gray-200">{ticket.location}</span> • Reported by {ticket.reportedBy} ({ticket.date})</p>
              <p className="text-xs text-gray-300 leading-relaxed bg-gray-900/60 p-3 rounded-xl border border-white/5">{ticket.description}</p>
            </div>

            {/* Ticket Timeline */}
            <div className="pt-2">
              <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">Resolution Timeline</h4>
              <div className="space-y-1.5 text-xs border-l border-white/10 pl-3">
                {ticket.timeline.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-amber-400">{step.time}</span>
                    <span className="text-gray-300">{step.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* New Complaint Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Report Campus Issue or Maintenance Request"
        footer={<Button onClick={handleCreateTicket}>Submit Ticket</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input
            label="Issue Summary Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. AC Cooling failure in Science Lab B2"
          />

          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Category"
              value={selectedCat}
              onChange={setSelectedCat}
              options={complaintMockData.categories.filter((c) => c !== 'All').map((c) => ({ label: c, value: c }))}
            />

            <Select
              label="Priority Level"
              value={priority}
              onChange={setPriority}
              options={complaintMockData.priorities.map((p) => ({ label: p, value: p }))}
            />
          </div>

          <Input
            label="Specific Location / Room Number"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Building 7, Room 204"
          />

          <Textarea
            label="Detailed Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue, symptoms, and urgency..."
          />
        </form>
      </Modal>
    </div>
  );
};

export default ComplaintsPage;
