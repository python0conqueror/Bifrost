import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Plus, Trash2, Eye, Clock, Sparkles } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput, Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/feedback/Modal';
import { EmptyState } from '../../components/feedback/EmptyState';
import { eventsService } from '../../services/events/eventsService';
import { eventMockData } from '../../mockData/eventData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';

export const EventsPage = () => {
  const { user, role } = useAuth();
  const isAdmin = user?.role === 'admin' || role === 'admin';

  const [category, setCategory] = useState('All');
  const [filterTab, setFilterTab] = useState('All');
  const [search, setSearch] = useState('');
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('bifrost_registered_events');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Admin Add Event Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [eventCategory, setEventCategory] = useState('Academic');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const { addToast } = useToast();

  useEffect(() => {
    eventsService.getEvents(category).then(setEvents);
  }, [category]);

  const handleRegisterRSVP = async (event) => {
    await eventsService.rsvpEvent(event.id);
    const nextReg = { ...registeredEvents, [event.id]: true };
    setRegisteredEvents(nextReg);
    localStorage.setItem('bifrost_registered_events', JSON.stringify(nextReg));
    addToast(`RSVP registered for "${event.title}"! Pass saved to profile.`, 'success');
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!title || !location) {
      addToast('Event title and location are required.', 'error');
      return;
    }
    const newEvent = {
      id: `evt-${Date.now()}`,
      title,
      category: eventCategory,
      location,
      description,
      formattedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      rsvps: 1,
      maxSlots: 100,
    };
    setEvents([newEvent, ...events]);
    addToast(`Event "${title}" published successfully!`, 'success');
    setIsAddModalOpen(false);
    setTitle('');
    setLocation('');
    setDescription('');
  };

  const handleDeleteEvent = (id, eventTitle) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    addToast(`Event "${eventTitle}" deleted.`, 'success');
  };

  const filteredEvents = events.filter((ev) => {
    const matchesSearch = ev.title.toLowerCase().includes(search.toLowerCase()) || ev.location.toLowerCase().includes(search.toLowerCase());
    const matchesTab =
      filterTab === 'All'
        ? true
        : filterTab === 'Featured'
        ? ev.rsvps > 50
        : filterTab === 'Upcoming'
        ? true
        : false;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-purple-400" /> Campus Events, Symposia & Hackathons
          </h1>
          <p className="text-xs text-gray-400 mt-1">Discover university workshops, cultural symposiums, sports leagues, and tech expos</p>
        </div>
        {isAdmin && (
          <Button icon={Plus} onClick={() => setIsAddModalOpen(true)} className="bg-purple-600 hover:bg-purple-500">
            Publish New Event
          </Button>
        )}
      </Card>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder="Search events by title or venue..."
          className="max-w-md"
        />

        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {['All', 'Upcoming', 'Featured'].map((tab) => (
            <Chip key={tab} label={tab} active={filterTab === tab} onClick={() => setFilterTab(tab)} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        {eventMockData.categories.map((cat) => (
          <Chip key={cat} label={cat} active={category === cat} onClick={() => setCategory(cat)} />
        ))}
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No Events Found"
          description={`No campus events match "${search}".`}
          actionLabel="Clear Filters"
          onAction={() => { setSearch(''); setCategory('All'); setFilterTab('All'); }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents.map((ev) => {
            const isRSVPed = registeredEvents[ev.id];
            return (
              <Card key={ev.id} className="flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="purple">{ev.category}</Badge>
                    <span className="text-[10px] text-gray-400 font-mono">{ev.formattedDate}</span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1 leading-snug">{ev.title}</h3>
                  <p className="text-xs text-gray-400 flex items-center gap-1 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" /> {ev.location}
                  </p>
                  <p className="text-xs text-gray-300 line-clamp-2">{ev.description}</p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 flex items-center gap-1 font-mono">
                    <Users className="w-3.5 h-3.5 text-purple-400" /> {ev.rsvps} / {ev.maxSlots} Seats
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedEvent(ev)}
                      className="p-1.5 rounded-lg border border-white/10 text-gray-300 hover:bg-white/10"
                      title="View Event Details"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <Button
                      size="sm"
                      variant={isRSVPed ? 'secondary' : 'primary'}
                      onClick={() => handleRegisterRSVP(ev)}
                    >
                      {isRSVPed ? 'RSVP Confirmed ✓' : 'Register RSVP'}
                    </Button>
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteEvent(ev.id, ev.title)}
                        className="p-1.5 rounded-lg border border-white/10 text-rose-400 hover:bg-rose-500/20"
                        title="Delete Event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Event Details Modal */}
      <Modal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent ? `Campus Event Details` : 'Event Details'}
        footer={
          selectedEvent && (
            <Button onClick={() => handleRegisterRSVP(selectedEvent)} className="bg-purple-600 hover:bg-purple-500">
              {registeredEvents[selectedEvent.id] ? 'RSVP Confirmed ✓' : 'Register RSVP Ticket'}
            </Button>
          )
        }
      >
        {selectedEvent && (
          <div className="space-y-3 text-xs text-gray-300">
            <h3 className="text-lg font-bold text-white">{selectedEvent.title}</h3>
            <div className="p-3 rounded-xl bg-gray-900 border border-white/10 space-y-1 font-mono">
              <p><strong className="text-white">Category:</strong> {selectedEvent.category}</p>
              <p><strong className="text-white">Venue:</strong> {selectedEvent.location}</p>
              <p><strong className="text-white">Date:</strong> {selectedEvent.formattedDate}</p>
              <p><strong className="text-white">RSVP Capacity:</strong> {selectedEvent.rsvps} / {selectedEvent.maxSlots} Seats Filled</p>
            </div>
            <p className="p-3 rounded-xl bg-black/40 border border-white/5 text-gray-300 leading-relaxed">
              {selectedEvent.description}
            </p>
          </div>
        )}
      </Modal>

      {/* Admin Add Event Modal */}
      {isAdmin && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Publish New Campus Event"
          footer={<Button onClick={handleAddEvent} className="bg-purple-600 hover:bg-purple-500">Publish Event</Button>}
        >
          <form className="space-y-4 text-xs">
            <Input label="Event Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. AI Hackathon 2026" />
            <Select label="Category" value={eventCategory} onChange={setEventCategory} options={[{ label: 'Academic', value: 'Academic' }, { label: 'Tech & Hackathon', value: 'Tech & Hackathon' }, { label: 'Cultural', value: 'Cultural' }, { label: 'Sports', value: 'Sports' }]} />
            <Input label="Venue Location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Main Auditorium" />
            <Textarea label="Event Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Event schedule, speakers, and details..." />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default EventsPage;
