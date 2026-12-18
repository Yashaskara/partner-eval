import { useState } from 'react';
import { api } from '../api.js';
import { STATUS_LABEL } from '../domains.js';
import Dialog from './Dialog.jsx';
import { useToast } from './Toast.jsx';

export default function EditPartnerDialog({ partner, onClose, onSaved }) {
  const [name, setName] = useState(partner.name);
  const [source, setSource] = useState(partner.source || '');
  const [status, setStatus] = useState(partner.status);
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  const canSave = name.trim() !== '' && !saving;

  async function handleSave() {
    if (!canSave) return;
    setSaving(true);
    try {
      await api.partners.update(partner.id, { name: name.trim(), source: source.trim(), status });
      onSaved();
    } catch (e) {
      toast('Could not save: ' + e.message);
      setSaving(false);
    }
  }

  return (
    <Dialog
      title="Edit partner"
      onClose={onClose}
      actions={
        <>
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={!canSave}>
            {saving ? 'Saving…' : 'Save'}
          </button>
        </>
      }
    >
      <div className="field" style={{ marginBottom: 12 }}>
        <label>Name</label>
        <input className="input" value={name} onChange={e => setName(e.target.value)} autoFocus
               onKeyDown={e => e.key === 'Enter' && handleSave()} />
      </div>
      <div className="field" style={{ marginBottom: 12 }}>
        <label>How you met / source</label>
        <input className="input" value={source} onChange={e => setSource(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && handleSave()} />
      </div>
      <div className="field">
        <label>Status</label>
        <div className="seg">
          {['active', 'paused', 'rejected'].map(s => (
            <button key={s} className={`seg-opt${status === s ? ' active' : ''}`} onClick={() => setStatus(s)}>{STATUS_LABEL[s]}</button>
          ))}
        </div>
      </div>
    </Dialog>
  );
}
