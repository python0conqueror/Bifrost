import React, { useState, useEffect } from 'react';
import { Ticket, Plus, ShieldCheck, Clock, AlertCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/feedback/Modal';
import { Input, Textarea } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Table, TableRow, TableCell } from '../../components/data/Table';
import { visitorPassService } from '../../services/visitorPassService';
import { useToast } from '../../components/feedback/Toast';

export const VisitorPassPage = () => {
  const [passes, setPasses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [latestSubmittedPass, setLatestSubmittedPass] = useState(null);

  const [guestName, setGuestName] = useState('');
  const [organization, setOrganization] = useState('');
  const [purpose, setPurpose] = useState('');
  const [gate, setGate] = useState('Main Gate 1');

  const { addToast } = useToast();

  useEffect(() => {
    visitorPassService.getPasses().then(setPasses);
  }, []);

  const handleGeneratePass = async (e) => {
    e.preventDefault();
    if (!guestName || !purpose) {
      addToast('Please fill out visitor name and purpose of visit.', 'error');
      return;
    }
    const newPass = await visitorPassService.createPass({
      guestName,
      organization,
      purpose,
      gate,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    });
    setLatestSubmittedPass(newPass);
    addToast(`Visitor Pass Request #${newPass.id} submitted! Status: PENDING ADMIN APPROVAL.`, 'info');
    setIsModalOpen(false);
    setGuestName('');
    setOrganization('');
    setPurpose('');
    visitorPassService.getPasses().then(setPasses);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Ticket className="w-6 h-6 text-orange-400" /> Digital Visitor Pass Management
          </h1>
          <p className="text-xs text-gray-400 mt-1">Submit gate pass requests for Campus Administration approval</p>
        </div>
        <Button icon={Plus} onClick={() => setIsModalOpen(true)} className="bg-orange-600 hover:bg-orange-500">
          Request Visitor Pass
        </Button>
      </Card>

      {/* Pending Approval Banner */}
      {latestSubmittedPass && (
        <Card className="border-amber-500/40 bg-amber-950/20 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400 animate-pulse" />
              <h4 className="text-sm font-bold text-white">Pass Request Submitted (Request ID: {latestSubmittedPass.id})</h4>
            </div>
            <Badge variant="amber">{latestSubmittedPass.status}</Badge>
          </div>

          <div className="space-y-1 text-xs text-gray-300">
            <p><strong className="text-white">Submission Timestamp:</strong> {latestSubmittedPass.submittedAt}</p>
            <p><strong className="text-white">Visitor:</strong> {latestSubmittedPass.guestName} ({latestSubmittedPass.organization || 'Guest'})</p>
            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-amber-300 mt-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{latestSubmittedPass.message}</span>
            </div>
          </div>
        </Card>
      )}

      {/* Active & Historical Visitor Passes Table */}
      <Card space-y-3>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-orange-400" /> Visitor Pass Logs & Request Status
        </h3>

        <Table headers={['Request ID', 'Guest Name', 'Organization', 'Purpose', 'Gate', 'Status']}>
          {passes.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-mono text-orange-400 font-bold">{p.id}</TableCell>
              <TableCell className="font-bold text-white">{p.guestName}</TableCell>
              <TableCell>{p.organization || 'Guest'}</TableCell>
              <TableCell>{p.purpose}</TableCell>
              <TableCell>{p.gate}</TableCell>
              <TableCell>
                <Badge variant={p.status === 'Approved' ? 'success' : 'amber'}>{p.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      {/* Generate Pass Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Request New Visitor Gate Pass"
        footer={<Button onClick={handleGeneratePass} className="bg-orange-600 hover:bg-orange-500">Submit Request for Review</Button>}
      >
        <form className="space-y-4 text-xs">
          <Input label="Visitor Full Name" value={guestName} onChange={(e) => setGuestName(e.target.value)} placeholder="e.g. Elena Rostova" />
          <Input label="Company / Organization" value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="e.g. Robotics Corp" />
          <Select label="Entry Checkpoint Gate" value={gate} onChange={setGate} options={[{ label: 'Main Gate 1', value: 'Main Gate 1' }, { label: 'North Gate 2', value: 'North Gate 2' }, { label: 'South Gate 3', value: 'South Gate 3' }]} />
          <Textarea label="Purpose of Visit" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Describe meeting, event, or department visit..." />
        </form>
      </Modal>
    </div>
  );
};

export default VisitorPassPage;
