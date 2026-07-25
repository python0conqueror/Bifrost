import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Clock, Plus, Check } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { eventsService } from '../../services/events/eventsService';
import { eventMockData } from '../../mockData/eventData';
import { useToast } from '../../components/feedback/Toast';

export const EventsPage = () => {
  const [category, setCategory] = useState('All');
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rsvps, setRsvps] = useState({});

  const { addToast } = useToast();

  useEffect(() => {
    eventsService.getEvents(category).then(setEvents);
  }, [category]);

  const handleRSVP = async (event) => {
    await eventsService.rsvpEvent(event.id);
    setRsvps((prev) => ({ ...prev, [event.id]: true }));
    addToast(`RSVP registered for "${event.title}"! Ticket saved to profile.`, 'success');
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-purple-400" /> Campus Events & Symposia
          </h1>
          <p className="text-xs text-gray-400 mt-1">Discover university workshops, hackathons, and sports events</p>
        </div>
      </Card>

      {/* Category Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        {eventMockData.categories.map((cat) => (
          <Chip key={cat} label={cat} active={category === cat} onClick={() => setCategory(cat)} />
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((ev) => {
          const isRSVPed = rsvps[ev.id];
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
                <span className="text-[11px] text-gray-400 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-purple-400" /> {ev.rsvps} / {ev.maxSlots} Seats
                </span>
                <Button
                  size="sm"
                  variant={isRSVPed ? 'secondary' : 'primary'}
                  onClick={() => handleRSVP(ev)}
                >
                  {isRSVPed ? 'RSVP Confirmed ✓' : 'Register RSVP'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default EventsPage;
