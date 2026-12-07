import { useState, useEffect } from 'react';
import Modal from '../common/Modal.jsx';
import { Plus, Trash2 } from 'lucide-react';
import { buildTemplateContent } from '../../utils/templates.js';

const emptyExperience = () => ({ title: '', company: '', dates: '', bullets: '' });
const emptySlide = () => ({ title: '', bullets: '', notes: '' });

const TemplateDetailsModal = ({ isOpen, onClose, template, onSubmit }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (!template || !isOpen) return;
    if (template.id === 'resume') {
      setForm({
        fullName: '',
        role: '',
        email: '',
        phone: '',
        location: '',
        summary: '',
        experience: [emptyExperience()],
        education: '',
        skills: ''
      });
    } else if (template.id === 'presentation') {
      setForm({
        presentationTitle: '',
        subtitle: '',
        audience: '',
        slides: [emptySlide(), emptySlide()]
      });
    } else if (template.id === 'project-proposal') {
      setForm({
        projectTitle: '',
        preparedBy: '',
        summary: '',
        objectives: '',
        timeline: '',
        budget: ''
      });
    } else if (template.id === 'meeting-notes') {
      setForm({
        meetingTitle: 'Meeting Notes',
        date: new Date().toLocaleDateString(),
        attendees: '',
        agenda: '',
        notes: '',
        actionItems: ''
      });
    } else if (template.id === 'weekly-report') {
      setForm({
        weekEnding: new Date().toLocaleDateString(),
        lead: '',
        highlights: '',
        goals: '',
        risks: ''
      });
    } else {
      setForm({});
    }
  }, [template, isOpen]);

  if (!template) return null;

  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = buildTemplateContent(template.id, form);
    const title =
      form.fullName ||
      form.presentationTitle ||
      form.projectTitle ||
      form.meetingTitle ||
      template.title;
    onSubmit?.({ title, content, templateId: template.id, form });
    onClose?.();
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500';
  const labelClass = 'block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Customize: ${template.title}`}
      size="lg"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="template-details-form"
            className="rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-bold text-white"
          >
            Generate Document
          </button>
        </>
      }
    >
      <form id="template-details-form" onSubmit={handleSubmit} className="space-y-4">
        {template.id === 'resume' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Full Name</label>
                <input className={inputClass} value={form.fullName || ''} onChange={(e) => setField('fullName', e.target.value)} required />
              </div>
              <div>
                <label className={labelClass}>Role / Title</label>
                <input className={inputClass} value={form.role || ''} onChange={(e) => setField('role', e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input type="email" className={inputClass} value={form.email || ''} onChange={(e) => setField('email', e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input className={inputClass} value={form.phone || ''} onChange={(e) => setField('phone', e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Location / Links</label>
                <input className={inputClass} value={form.location || ''} onChange={(e) => setField('location', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Professional Summary</label>
              <textarea rows={3} className={inputClass} value={form.summary || ''} onChange={(e) => setField('summary', e.target.value)} />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className={labelClass + ' mb-0'}>Work Experience</label>
                <button
                  type="button"
                  onClick={() => setField('experience', [...(form.experience || []), emptyExperience()])}
                  className="flex items-center gap-1 text-[11px] font-semibold text-blue-600"
                >
                  <Plus size={12} /> Add entry
                </button>
              </div>
              {(form.experience || []).map((exp, idx) => (
                <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 space-y-2">
                  <div className="flex justify-between gap-2">
                    <input className={inputClass} placeholder="Job title" value={exp.title} onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setField('experience', next);
                    }} />
                    <button type="button" onClick={() => setField('experience', form.experience.filter((_, i) => i !== idx))} className="text-red-500 p-1">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input className={inputClass} placeholder="Company" value={exp.company} onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...next[idx], company: e.target.value };
                      setField('experience', next);
                    }} />
                    <input className={inputClass} placeholder="Dates (e.g. Jan 2022 – Present)" value={exp.dates} onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...next[idx], dates: e.target.value };
                      setField('experience', next);
                    }} />
                  </div>
                  <textarea rows={2} className={inputClass} placeholder="Bullet points (one per line)" value={exp.bullets} onChange={(e) => {
                    const next = [...form.experience];
                    next[idx] = { ...next[idx], bullets: e.target.value };
                    setField('experience', next);
                  }} />
                </div>
              ))}
            </div>
            <div>
              <label className={labelClass}>Education</label>
              <textarea rows={2} className={inputClass} value={form.education || ''} onChange={(e) => setField('education', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Skills</label>
              <textarea rows={2} className={inputClass} value={form.skills || ''} onChange={(e) => setField('skills', e.target.value)} />
            </div>
          </>
        )}

        {template.id === 'presentation' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Presentation Title</label>
                <input className={inputClass} value={form.presentationTitle || ''} onChange={(e) => setField('presentationTitle', e.target.value)} required />
              </div>
              <div>
                <label className={labelClass}>Subtitle / Presenter</label>
                <input className={inputClass} value={form.subtitle || ''} onChange={(e) => setField('subtitle', e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Audience / Theme</label>
                <input className={inputClass} value={form.audience || ''} onChange={(e) => setField('audience', e.target.value)} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className={labelClass + ' mb-0'}>Slides</label>
                <button
                  type="button"
                  onClick={() => setField('slides', [...(form.slides || []), emptySlide()])}
                  className="flex items-center gap-1 text-[11px] font-semibold text-blue-600"
                >
                  <Plus size={12} /> Add slide
                </button>
              </div>
              {(form.slides || []).map((slide, idx) => (
                <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/80 p-3 space-y-2">
                  <div className="flex gap-2">
                    <input className={inputClass} placeholder={`Slide ${idx + 1} title`} value={slide.title} onChange={(e) => {
                      const next = [...form.slides];
                      next[idx] = { ...next[idx], title: e.target.value };
                      setField('slides', next);
                    }} />
                    <button type="button" onClick={() => setField('slides', form.slides.filter((_, i) => i !== idx))} className="text-red-500 p-1 shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <textarea rows={3} className={inputClass} placeholder="Bullet points (one per line)" value={slide.bullets} onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...next[idx], bullets: e.target.value };
                    setField('slides', next);
                  }} />
                  <input className={inputClass} placeholder="Speaker notes (optional)" value={slide.notes} onChange={(e) => {
                    const next = [...form.slides];
                    next[idx] = { ...next[idx], notes: e.target.value };
                    setField('slides', next);
                  }} />
                </div>
              ))}
            </div>
          </>
        )}

        {template.id === 'project-proposal' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Project Title</label>
                <input className={inputClass} value={form.projectTitle || ''} onChange={(e) => setField('projectTitle', e.target.value)} required />
              </div>
              <div>
                <label className={labelClass}>Prepared By</label>
                <input className={inputClass} value={form.preparedBy || ''} onChange={(e) => setField('preparedBy', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Executive Summary</label>
              <textarea rows={3} className={inputClass} value={form.summary || ''} onChange={(e) => setField('summary', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Objectives (one per line)</label>
              <textarea rows={3} className={inputClass} value={form.objectives || ''} onChange={(e) => setField('objectives', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Timeline & Milestones</label>
              <textarea rows={2} className={inputClass} value={form.timeline || ''} onChange={(e) => setField('timeline', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Budget & Resources</label>
              <textarea rows={2} className={inputClass} value={form.budget || ''} onChange={(e) => setField('budget', e.target.value)} />
            </div>
          </>
        )}

        {template.id === 'meeting-notes' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Meeting Title</label>
                <input className={inputClass} value={form.meetingTitle || ''} onChange={(e) => setField('meetingTitle', e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Date</label>
                <input className={inputClass} value={form.date || ''} onChange={(e) => setField('date', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Attendees</label>
              <input className={inputClass} value={form.attendees || ''} onChange={(e) => setField('attendees', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Agenda (one item per line)</label>
              <textarea rows={3} className={inputClass} value={form.agenda || ''} onChange={(e) => setField('agenda', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Discussion Notes</label>
              <textarea rows={3} className={inputClass} value={form.notes || ''} onChange={(e) => setField('notes', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Action Items (one per line)</label>
              <textarea rows={3} className={inputClass} value={form.actionItems || ''} onChange={(e) => setField('actionItems', e.target.value)} />
            </div>
          </>
        )}

        {template.id === 'weekly-report' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Week Ending</label>
                <input className={inputClass} value={form.weekEnding || ''} onChange={(e) => setField('weekEnding', e.target.value)} />
              </div>
              <div>
                <label className={labelClass}>Lead</label>
                <input className={inputClass} value={form.lead || ''} onChange={(e) => setField('lead', e.target.value)} />
              </div>
            </div>
            <div>
              <label className={labelClass}>Highlights (one per line)</label>
              <textarea rows={3} className={inputClass} value={form.highlights || ''} onChange={(e) => setField('highlights', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Goals / Tasks (one per line)</label>
              <textarea rows={3} className={inputClass} value={form.goals || ''} onChange={(e) => setField('goals', e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Risks & Blockers</label>
              <textarea rows={2} className={inputClass} value={form.risks || ''} onChange={(e) => setField('risks', e.target.value)} />
            </div>
          </>
        )}
      </form>
    </Modal>
  );
};

export default TemplateDetailsModal;
