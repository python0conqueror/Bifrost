import React, { useState, useEffect } from 'react';
import { Megaphone, Pin, Search } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput } from '../../components/ui/Input';
import { announcementService } from '../../services/announcements/announcementService';
import { announcementMockData } from '../../mockData/announcementData';

export const AnnouncementsPage = () => {
  const [department, setDepartment] = useState('All');
  const [search, setSearch] = useState('');
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    announcementService.getAnnouncements(department).then(setAnnouncements);
  }, [department]);

  const filtered = announcements.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-blue-400" /> Campus Announcements & Notices
          </h1>
          <p className="text-xs text-gray-400 mt-1">Official university broadcasts, department circulars, and emergency bulletins</p>
        </div>
      </Card>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch('')}
          placeholder="Search announcements..."
          className="max-w-md"
        />
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {announcementMockData.departments.map((dep) => (
            <Chip key={dep} label={dep} active={department === dep} onClick={() => setDepartment(dep)} />
          ))}
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <Card key={item.id} className={`space-y-3 ${item.pinned ? 'border-blue-500/30 bg-blue-950/20' : ''}`}>
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                {item.pinned && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                    <Pin className="w-3 h-3" /> Pinned
                  </span>
                )}
                <Badge variant="purple">{item.department}</Badge>
                {item.priority === 'urgent' && <Badge variant="danger">Urgent</Badge>}
              </div>
              <span className="text-[10px] text-gray-500 font-mono">{item.date}</span>
            </div>

            <div>
              <h3 className="text-base font-bold text-white mb-1">{item.title}</h3>
              <p className="text-xs text-gray-300 leading-relaxed">{item.content}</p>
            </div>

            <div className="text-[10px] text-gray-400 border-t border-white/5 pt-2">
              Issued by: <span className="text-gray-200 font-medium">{item.author}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsPage;
