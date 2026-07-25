import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, MapPin, Calendar, Bus, BookOpen, Utensils } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const ActionCard = ({ cardData, onClickAction }) => {
  const navigate = useNavigate();
  if (!cardData) return null;

  const getIcon = () => {
    switch (cardData.type) {
      case 'ROOM_BOOKING':
        return Calendar;
      case 'BUS_TRACK':
        return Bus;
      case 'LIBRARY_SEARCH':
        return BookOpen;
      case 'CANTEEN_ORDER':
        return Utensils;
      default:
        return Sparkles;
    }
  };

  const IconComponent = getIcon();

  const handleAction = () => {
    if (onClickAction) onClickAction(cardData);
    if (cardData.actionPath) navigate(cardData.actionPath);
  };

  return (
    <Card className="mt-2.5 p-3.5 bg-gray-900/90 border border-blue-500/30 rounded-2xl space-y-2.5 backdrop-blur-xl">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
          <IconComponent className="w-4 h-4" />
        </div>
        <div>
          <h5 className="text-xs font-bold text-white">{cardData.title}</h5>
          <p className="text-[11px] text-gray-300 mt-0.5">{cardData.details}</p>
        </div>
      </div>

      <Button
        size="sm"
        fullWidth
        icon={ArrowRight}
        iconPosition="right"
        onClick={handleAction}
        className="text-xs py-1.5"
      >
        {cardData.actionText || 'Execute Action'}
      </Button>
    </Card>
  );
};

export default ActionCard;
