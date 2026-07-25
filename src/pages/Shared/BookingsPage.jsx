import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CheckCircle2, Layers } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Input } from '../../components/ui/Input';
import { bookingService } from '../../services/booking/bookingService';
import { bookingMockData } from '../../mockData/bookingData';
import { useToast } from '../../components/feedback/Toast';

export const BookingsPage = () => {
  const [category, setCategory] = useState('All');
  const [resources, setResources] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [purpose, setPurpose] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-07-26');

  const { addToast } = useToast();

  useEffect(() => {
    bookingService.getResources(category).then(setResources);
    bookingService.getMyBookings().then(setMyBookings);
  }, [category]);

  const handleConfirmBooking = async () => {
    if (!selectedSlot) {
      addToast('Please select a time slot.', 'error');
      return;
    }
    try {
      const bkg = await bookingService.createBooking({
        resourceName: selectedResource.name,
        date: bookingDate,
        timeSlot: selectedSlot,
        purpose,
      });
      addToast(`Booking confirmed for ${bkg.resourceName}!`, 'success');
      setSelectedResource(null);
      setSelectedSlot('');
      setPurpose('');
      bookingService.getMyBookings().then(setMyBookings);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-400" /> Facility & Resource Booking
          </h1>
          <p className="text-xs text-gray-400 mt-1">Reserve classrooms, computing labs, auditoriums, and tech equipment</p>
        </div>
      </Card>

      {/* Categories */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1">
        {bookingMockData.categories.map((cat) => (
          <Chip key={cat} label={cat} active={category === cat} onClick={() => setCategory(cat)} />
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((res) => (
          <Card key={res.id} className="flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Badge variant="purple">{res.category}</Badge>
                <Badge variant={res.status === 'Available' ? 'success' : 'warning'}>{res.status}</Badge>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{res.name}</h3>
              <p className="text-xs text-gray-400 flex items-center gap-1 mb-2">
                <MapPin className="w-3.5 h-3.5" /> {res.building} (Cap: {res.capacity})
              </p>

              <div className="flex flex-wrap gap-1 mt-2">
                {res.equipment.map((eq, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-gray-900 border border-white/10 text-gray-300">
                    ⚡ {eq}
                  </span>
                ))}
              </div>
            </div>

            <Button
              size="sm"
              variant={res.status === 'Available' ? 'primary' : 'secondary'}
              onClick={() => setSelectedResource(res)}
            >
              Reserve Slot
            </Button>
          </Card>
        ))}
      </div>

      {/* Active Bookings List */}
      <Card className="space-y-3">
        <h3 className="text-base font-bold text-white">Your Active Bookings</h3>
        {myBookings.length === 0 ? (
          <p className="text-xs text-gray-400">No active bookings.</p>
        ) : (
          myBookings.map((b) => (
            <div key={b.id} className="p-3.5 rounded-2xl bg-gray-900/80 border border-white/10 flex justify-between items-center text-xs">
              <div>
                <h4 className="font-bold text-white">{b.resourceName}</h4>
                <p className="text-gray-400">{b.date} • <span className="text-blue-400 font-mono">{b.timeSlot}</span></p>
                <p className="text-[11px] text-gray-400 mt-0.5">Purpose: {b.purpose}</p>
              </div>
              <Badge variant="success">{b.status}</Badge>
            </div>
          ))
        )}
      </Card>

      {/* Booking Modal */}
      {selectedResource && (
        <Modal
          isOpen={Boolean(selectedResource)}
          onClose={() => setSelectedResource(null)}
          title={`Reserve ${selectedResource.name}`}
          footer={
            <Button onClick={handleConfirmBooking}>
              Confirm Reservation
            </Button>
          }
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1">Select Booking Date</label>
              <input
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="w-full bg-gray-900 text-gray-100 border border-white/10 rounded-xl p-2.5 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1">Select Available Time Slot</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedResource.availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-2.5 rounded-xl border text-xs font-mono transition-all ${
                      selectedSlot === slot
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-bold'
                        : 'bg-gray-900 text-gray-400 border-white/10 hover:bg-white/5'
                    }`}
                  >
                    ⏰ {slot}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Booking Purpose / Group Name"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="e.g. Study Group Review Session"
            />
          </div>
        </Modal>
      )}
    </div>
  );
};

export default BookingsPage;
