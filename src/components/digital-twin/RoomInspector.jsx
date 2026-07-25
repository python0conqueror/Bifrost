import React, { useState, useEffect } from 'react';
import { DoorOpen, Wifi, Tv, Wind, Accessibility, Calendar } from 'lucide-react';
import { Modal } from '../feedback/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { FloorSelector } from './FloorSelector';
import { roomService } from '../../services/digital-twin/digitalTwinServices';
import { useToast } from '../feedback/Toast';

export const RoomInspector = ({ building, isOpen, onClose }) => {
  const [selectedFloor, setSelectedFloor] = useState(0);
  const [rooms, setRooms] = useState([]);
  const { addToast } = useToast();

  useEffect(() => {
    if (building) {
      roomService.getRoomsByBuilding(building.id, selectedFloor).then(setRooms);
    }
  }, [building, selectedFloor]);

  if (!building) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${building.name} — Room Inspector`}
      size="xl"
    >
      <div className="space-y-4">
        {/* Floor Selector Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <FloorSelector
            selectedFloor={selectedFloor}
            onSelectFloor={setSelectedFloor}
            totalFloors={building.floors}
          />
          <span className="text-xs text-gray-400 font-mono">
            {rooms.length} Rooms registered on this level
          </span>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rooms.length === 0 ? (
            <div className="col-span-2 p-8 text-center text-xs text-gray-500 glass-card rounded-2xl">
              No registered classrooms or labs on Floor Level {selectedFloor}.
            </div>
          ) : (
            rooms.map((rm) => (
              <div key={rm.id} className="p-4 rounded-2xl bg-gray-900/80 border border-white/10 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-bold text-white font-mono">{rm.roomNumber}</span>
                    <Badge variant={rm.status === 'Available' ? 'success' : 'warning'}>{rm.status}</Badge>
                  </div>
                  <h4 className="text-xs font-bold text-blue-400">{rm.type}</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Occupancy: <strong className="text-gray-200">{rm.occupancy} / {rm.capacity}</strong>
                  </p>
                  {rm.currentClass && (
                    <p className="text-[11px] text-amber-300 mt-1 bg-amber-500/10 p-1.5 rounded-lg border border-amber-500/20">
                      Ongoing: {rm.currentClass}
                    </p>
                  )}
                </div>

                {/* Equipment Badges */}
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {rm.equipment.map((eq, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-black/40 border border-white/10 text-gray-300">
                        ⚡ {eq}
                      </span>
                    ))}
                  </div>

                  <Button
                    size="sm"
                    fullWidth
                    variant={rm.status === 'Available' ? 'primary' : 'secondary'}
                    onClick={() => {
                      addToast(`Reservation request sent for ${rm.roomNumber} (${rm.buildingName}).`, 'success');
                    }}
                  >
                    {rm.status === 'Available' ? 'Book Room' : 'View Schedule'}
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
};

export default RoomInspector;
