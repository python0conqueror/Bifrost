import React, { useState } from 'react';
import { Users, UserPlus, Search, Shield, Filter, MoreVertical, Edit2, Trash2, CheckCircle, Ban } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Table, TableRow, TableCell } from '../../components/data/Table';
import { Modal } from '../../components/feedback/Modal';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { useToast } from '../../components/feedback/Toast';

export const AdminUsersPage = () => {
  const { addToast } = useToast();

  const [users, setUsers] = useState([
    { id: 'usr-101', name: 'Alex Johnson', email: 'student@bifrost.edu', role: 'Student', department: 'Computer Science', status: 'Active', lastActive: '2 mins ago' },
    { id: 'usr-102', name: 'Dr. Robert Chen', email: 'faculty@bifrost.edu', role: 'Faculty', department: 'Electrical Eng', status: 'Active', lastActive: '15 mins ago' },
    { id: 'usr-103', name: 'Marcus Wright', email: 'visitor@bifrost.edu', role: 'Visitor', department: 'Global Tech Delegates', status: 'Active', lastActive: '1 hour ago' },
    { id: 'usr-104', name: 'Sophia Martinez', email: 'admin@bifrost.edu', role: 'Admin', department: 'Operations HQ', status: 'Active', lastActive: 'Just now' },
    { id: 'usr-105', name: 'Liam Davies', email: 'liam.d@bifrost.edu', role: 'Student', department: 'Mechanical Eng', status: 'Suspended', lastActive: '3 days ago' },
  ]);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState('Student');
  const [formDepartment, setFormDepartment] = useState('Computer Science');

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!formName || !formEmail) {
      addToast('Name and email are required.', 'error');
      return;
    }
    const newUser = {
      id: `usr-${Date.now()}`,
      name: formName,
      email: formEmail,
      role: formRole,
      department: formDepartment,
      status: 'Active',
      lastActive: 'Just now',
    };
    setUsers([newUser, ...users]);
    addToast(`User account created for ${formName}.`, 'success');
    setIsAddModalOpen(false);
    setFormName('');
    setFormEmail('');
  };

  const handleToggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = u.status === 'Active' ? 'Suspended' : 'Active';
          addToast(`User ${u.name} status set to ${nextStatus}.`, 'info');
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  const handleDeleteUser = (id, name) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    addToast(`User account for ${name} removed.`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-400" /> User & Role Access Management
          </h1>
          <p className="text-xs text-gray-400 mt-1">Manage user identities, active sessions, and role-based permissions across the university</p>
        </div>
        <Button icon={UserPlus} onClick={() => setIsAddModalOpen(true)} className="bg-purple-600 hover:bg-purple-500">
          Add New User
        </Button>
      </Card>

      {/* Filter Toolbar */}
      <Card className="flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users by name or email..."
            className="w-full bg-gray-900 text-white text-xs border border-white/10 rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-purple-500/50"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-xs text-gray-400">Filter Role:</span>
          {['All', 'Student', 'Faculty', 'Visitor', 'Admin'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1 text-xs font-semibold rounded-xl transition-all ${
                roleFilter === r ? 'bg-purple-600 text-white shadow-md' : 'bg-gray-900 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </Card>

      {/* User Table */}
      <Card space-y-4>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-400" /> Registered User Accounts ({filteredUsers.length})
        </h3>

        <Table headers={['User Name & Email', 'Role Persona', 'Department / Org', 'Status', 'Last Active', 'Actions']}>
          {filteredUsers.map((u) => (
            <TableRow key={u.id}>
              <TableCell>
                <div>
                  <h4 className="text-xs font-bold text-white">{u.name}</h4>
                  <span className="text-[10px] text-gray-400">{u.email}</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={u.role === 'Admin' ? 'purple' : u.role === 'Faculty' ? 'info' : u.role === 'Visitor' ? 'orange' : 'neutral'}>
                  {u.role}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-gray-300">{u.department}</TableCell>
              <TableCell>
                <span className={`text-xs font-semibold ${u.status === 'Active' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  ● {u.status}
                </span>
              </TableCell>
              <TableCell className="font-mono text-gray-400">{u.lastActive}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleToggleStatus(u.id)}
                    title={u.status === 'Active' ? 'Suspend User' : 'Activate User'}
                    className={`p-1.5 rounded-lg border border-white/10 hover:bg-white/10 ${u.status === 'Active' ? 'text-amber-400' : 'text-emerald-400'}`}
                  >
                    {u.status === 'Active' ? <Ban className="w-3.5 h-3.5" /> : <CheckCircle className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => handleDeleteUser(u.id, u.name)}
                    title="Delete User"
                    className="p-1.5 rounded-lg border border-white/10 hover:bg-rose-500/20 text-rose-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      {/* Add User Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Campus User"
        footer={<Button onClick={handleCreateUser} className="bg-purple-600 hover:bg-purple-500">Create User</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input label="Full Name" value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="e.g. Jordan Miller" />
          <Input label="University Email" type="email" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} placeholder="jordan@bifrost.edu" />
          <Select label="Role Persona" value={formRole} onChange={setFormRole} options={[{ label: 'Student', value: 'Student' }, { label: 'Faculty', value: 'Faculty' }, { label: 'Visitor', value: 'Visitor' }, { label: 'Admin', value: 'Admin' }]} />
          <Input label="Department / Organization" value={formDepartment} onChange={(e) => setFormDepartment(e.target.value)} placeholder="e.g. School of AI" />
        </form>
      </Modal>
    </div>
  );
};

export default AdminUsersPage;
