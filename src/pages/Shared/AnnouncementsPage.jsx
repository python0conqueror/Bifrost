import React, { useState, useEffect } from 'react';
import { Megaphone, Pin, Search, Plus, Trash2, Eye, CheckCircle, Circle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, Chip } from '../../components/ui/Badge';
import { SearchInput, Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Modal } from '../../components/feedback/Modal';
import { EmptyState } from '../../components/feedback/EmptyState';
import { announcementService } from '../../services/announcements/announcementService';
import { announcementMockData } from '../../mockData/announcementData';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/feedback/Toast';

export const AnnouncementsPage = () => {
  const { user, role } = useAuth();
  const isAdmin = user?.role === 'admin' || role === 'admin';

  const [department, setDepartment] = useState('All');
  const [search, setSearch] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [readNotices, setReadNotices] = useState(() => {
    try {
      const saved = localStorage.getItem('bifrost_read_announcements');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Admin Add Announcement Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [targetDept, setTargetDept] = useState('All');
  const [priority, setPriority] = useState('normal');
  const [content, setContent] = useState('');

  const { addToast } = useToast();

  useEffect(() => {
    announcementService.getAnnouncements(department).then(setAnnouncements);
  }, [department]);

  const toggleReadStatus = (id) => {
    const nextRead = { ...readNotices, [id]: !readNotices[id] };
    setReadNotices(nextRead);
    localStorage.setItem('bifrost_read_announcements', JSON.stringify(nextRead));
  };

  const handleOpenNoticeDetails = (notice) => {
    setSelectedNotice(notice);
    if (!readNotices[notice.id]) {
      toggleReadStatus(notice.id);
    }
  };

  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    if (!title || !content) {
      addToast('Title and content are required.', 'error');
      return;
    }
    const newNotice = {
      id: `anc-${Date.now()}`,
      title,
      department: targetDept,
      priority,
      content,
      author: user?.name || 'Campus Operations HQ',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      pinned: priority === 'urgent',
    };
    setAnnouncements([newNotice, ...announcements]);
    addToast(`Announcement "${title}" broadcasted!`, 'success');
    setIsAddModalOpen(false);
    setTitle('');
    setContent('');
  };

  const handleDeleteAnnouncement = (id, noticeTitle) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    addToast(`Notice "${noticeTitle}" removed.`, 'success');
  };

  const filtered = announcements.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) || a.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Megaphone className="w-6 h-6 text-blue-400" /> Campus Announcements & Official Circulars
          </h1>
          <p className="text-xs text-gray-400 mt-1">Official university broadcasts, department circulars, examination schedules, and emergency bulletins</p>
        </div>
        {isAdmin && (
          <Button icon={Plus} onClick={() => setIsAddModalOpen(true)} className="bg-purple-600 hover:bg-purple-500">
            Publish Announcement
          </Button>
        )}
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
      {filtered.length === 0 ? (
        <EmptyState
          icon={Megaphone}
          title="No Announcements Found"
          description={`No circulars match "${search}".`}
          actionLabel="Clear Filter"
          onAction={() => { setSearch(''); setDepartment('All'); }}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const isRead = readNotices[item.id];
            return (
              <Card key={item.id} className={`space-y-3 transition-all ${item.pinned ? 'border-blue-500/30 bg-blue-950/20' : ''} ${!isRead ? 'border-l-4 border-l-blue-400' : 'opacity-85'}`}>
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-2">
                    {item.pinned && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        <Pin className="w-3 h-3" /> Pinned
                      </span>
                    )}
                    <Badge variant="purple">{item.department}</Badge>
                    {item.priority === 'urgent' && <Badge variant="danger">Urgent</Badge>}
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${isRead ? 'bg-gray-800 text-gray-400' : 'bg-blue-500/20 text-blue-300'}`}>
                      {isRead ? 'Read' : 'Unread'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-500 font-mono">{item.date}</span>
                    <button
                      onClick={() => toggleReadStatus(item.id)}
                      className="p-1 text-gray-400 hover:text-white"
                      title={isRead ? 'Mark as Unread' : 'Mark as Read'}
                    >
                      {isRead ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Circle className="w-3.5 h-3.5" />}
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteAnnouncement(item.id, item.title)}
                        className="p-1 text-rose-400 hover:bg-rose-500/20 rounded"
                        title="Delete Notice"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold text-white mb-1 cursor-pointer hover:text-blue-300" onClick={() => handleOpenNoticeDetails(item)}>{item.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">{item.content}</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-gray-400">
                  <span>Issued by: <strong className="text-gray-200">{item.author}</strong></span>
                  <button onClick={() => handleOpenNoticeDetails(item)} className="text-blue-400 hover:underline flex items-center gap-1 font-bold">
                    <Eye className="w-3 h-3" /> Read Full Circular
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Announcement Details Modal */}
      <Modal
        isOpen={!!selectedNotice}
        onClose={() => setSelectedNotice(null)}
        title={selectedNotice ? `Official Notice Details` : 'Notice Details'}
        footer={<Button onClick={() => setSelectedNotice(null)}>Close</Button>}
      >
        {selectedNotice && (
          <div className="space-y-3 text-xs text-gray-300">
            <h3 className="text-base font-bold text-white">{selectedNotice.title}</h3>
            <div className="p-2.5 rounded-xl bg-gray-900 border border-white/10 flex justify-between items-center text-gray-400 font-mono">
              <span>Department: <strong className="text-purple-400">{selectedNotice.department}</strong></span>
              <span>Issued: <strong className="text-white">{selectedNotice.date}</strong></span>
            </div>
            <p className="p-4 rounded-xl bg-black/40 border border-white/5 text-gray-200 leading-relaxed whitespace-pre-line">
              {selectedNotice.content}
            </p>
            <p className="text-[10px] text-gray-500">Issued by: {selectedNotice.author}</p>
          </div>
        )}
      </Modal>

      {/* Admin Add Modal */}
      {isAdmin && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Broadcast Campus Announcement"
          footer={<Button onClick={handleAddAnnouncement} className="bg-purple-600 hover:bg-purple-500">Broadcast Notice</Button>}
        >
          <form className="space-y-4 text-xs">
            <Input label="Announcement Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Scheduled HVAC Maintenance" />
            <Select label="Department Filter" value={targetDept} onChange={setTargetDept} options={[{ label: 'All Campus', value: 'All' }, { label: 'Computer Science', value: 'Computer Science' }, { label: 'Administration', value: 'Administration' }]} />
            <Select label="Priority Level" value={priority} onChange={setPriority} options={[{ label: 'Normal', value: 'normal' }, { label: 'Urgent / Pinned', value: 'urgent' }]} />
            <Textarea label="Notice Body Content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Detailed message for students and faculty..." />
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AnnouncementsPage;
