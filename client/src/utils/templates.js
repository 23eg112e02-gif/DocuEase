export const DOCUMENT_TEMPLATES = [
  {
    id: 'blank',
    title: 'Blank Document',
    description: 'Start from scratch with a clean slate',
    icon: 'File',
    structured: false,
    content: ''
  },
  {
    id: 'meeting-notes',
    title: 'Meeting Notes',
    description: 'Structure agendas, attendees, and action items',
    icon: 'Users',
    structured: true,
    fields: ['meetingTitle', 'date', 'attendees', 'agenda', 'notes', 'actionItems'],
    content: '' // generated from form
  },
  {
    id: 'project-proposal',
    title: 'Project Proposal',
    description: 'Pitch ideas, scope, timeline, and goals',
    icon: 'Briefcase',
    structured: true,
    fields: ['projectTitle', 'preparedBy', 'summary', 'objectives', 'timeline', 'budget'],
    content: ''
  },
  {
    id: 'resume',
    title: 'Modern Resume',
    description: 'Professional CV layout with experience & skills',
    icon: 'UserCheck',
    structured: true,
    fields: ['fullName', 'role', 'email', 'phone', 'location', 'summary', 'experience', 'education', 'skills'],
    content: ''
  },
  {
    id: 'weekly-report',
    title: 'Weekly Status Report',
    description: 'Progress updates, accomplishments, and next steps',
    icon: 'Calendar',
    structured: true,
    fields: ['weekEnding', 'lead', 'highlights', 'goals', 'risks'],
    content: ''
  },
  {
    id: 'presentation',
    title: 'Presentation / PPT',
    description: 'Slide deck with title, bullets, and section dividers',
    icon: 'Presentation',
    structured: true,
    fields: ['presentationTitle', 'subtitle', 'audience', 'slides'],
    content: ''
  }
];

/** Build HTML content from structured form data */
export const buildTemplateContent = (templateId, data = {}) => {
  switch (templateId) {
    case 'resume': {
      const exp = (data.experience || [])
        .filter((e) => e.company || e.title)
        .map(
          (e) =>
            `<h3>${e.title || 'Role'} &bull; ${e.company || 'Company'}</h3>
<p><em>${e.dates || ''}</em></p>
<ul>${(e.bullets || '')
  .split('\n')
  .filter(Boolean)
  .map((b) => `<li>${b.trim()}</li>`)
  .join('')}</ul>`
        )
        .join('');
      return `<h1>${data.fullName || 'Your Name'}</h1>
<p><strong>${data.role || 'Role / Title'}</strong> | ${data.email || 'email@example.com'} | ${data.phone || ''} | ${data.location || ''}</p>
<hr>
<h2>Professional Summary</h2>
<p>${data.summary || ''}</p>
<h2>Experience</h2>
${exp || '<p><em>Add work experience</em></p>'}
<h2>Skills</h2>
<p>${data.skills || ''}</p>
<h2>Education</h2>
<p>${data.education || ''}</p>`;
    }
    case 'presentation': {
      const slides = (data.slides || [])
        .filter((s) => s.title || s.bullets)
        .map((s, i) => {
          const bullets = (s.bullets || '')
            .split('\n')
            .filter(Boolean)
            .map((b) => `<li>${b.trim()}</li>`)
            .join('');
          return `<h2>Slide ${i + 1}: ${s.title || 'Untitled'}</h2>
<ul>${bullets}</ul>
${s.notes ? `<p><em>Notes: ${s.notes}</em></p>` : ''}
<hr>`;
        })
        .join('\n');
      return `<h1>${data.presentationTitle || 'Presentation Title'}</h1>
<p><strong>${data.subtitle || ''}</strong></p>
<p><em>Audience / Theme: ${data.audience || ''}</em></p>
<hr>
${slides || '<p><em>Add slides in the form</em></p>'}`;
    }
    case 'project-proposal': {
      return `<h1>${data.projectTitle || 'Project Proposal'}</h1>
<p><em>Prepared by: ${data.preparedBy || ''}</em></p>
<hr>
<h2>Executive Summary</h2>
<p>${data.summary || ''}</p>
<h2>Project Objectives</h2>
<ul>${(data.objectives || '')
  .split('\n')
  .filter(Boolean)
  .map((o) => `<li>${o.trim()}</li>`)
  .join('')}</ul>
<h2>Timeline & Milestones</h2>
<p>${data.timeline || ''}</p>
<h2>Budget & Resources</h2>
<p>${data.budget || ''}</p>`;
    }
    case 'meeting-notes': {
      return `<h1>${data.meetingTitle || 'Meeting Notes'}</h1>
<p><strong>Date:</strong> ${data.date || new Date().toLocaleDateString()}</p>
<p><strong>Attendees:</strong> ${data.attendees || ''}</p>
<hr>
<h2>1. Agenda</h2>
<ul>${(data.agenda || '')
  .split('\n')
  .filter(Boolean)
  .map((a) => `<li>${a.trim()}</li>`)
  .join('')}</ul>
<h2>2. Discussion Notes</h2>
<p>${data.notes || ''}</p>
<h2>3. Action Items</h2>
<ul data-type="taskList">${(data.actionItems || '')
  .split('\n')
  .filter(Boolean)
  .map(
    (a) =>
      `<li data-type="taskItem"><label><input type="checkbox"></label><div>${a.trim()}</div></li>`
  )
  .join('')}</ul>`;
    }
    case 'weekly-report': {
      return `<h1>Weekly Status Report</h1>
<p><strong>Week Ending:</strong> ${data.weekEnding || new Date().toLocaleDateString()} &bull; <strong>Lead:</strong> ${data.lead || ''}</p>
<hr>
<h2>Highlights & Key Accomplishments</h2>
<ul>${(data.highlights || '')
  .split('\n')
  .filter(Boolean)
  .map((h) => `<li>${h.trim()}</li>`)
  .join('')}</ul>
<h2>Current Sprint Goals</h2>
<ul data-type="taskList">${(data.goals || '')
  .split('\n')
  .filter(Boolean)
  .map(
    (g) =>
      `<li data-type="taskItem"><label><input type="checkbox"></label><div>${g.trim()}</div></li>`
  )
  .join('')}</ul>
<h2>Risks & Blockers</h2>
<p>${data.risks || 'None identified at this time.'}</p>`;
    }
    default:
      return data.content || '';
  }
};

/** Static fallback content for templates that still support one-click apply */
export const getStaticTemplateContent = (templateId) => {
  const statics = {
    blank: '',
    'meeting-notes': `<h1>Meeting Notes</h1>
<p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
<p><strong>Attendees:</strong> Person 1, Person 2, Person 3</p>
<hr>
<h2>1. Agenda</h2>
<ul>
  <li>Review project milestones</li>
  <li>Sprint roadmap & deliverables</li>
  <li>Open discussion & blockers</li>
</ul>
<h2>2. Discussion Notes</h2>
<p>Key points discussed during the sync:</p>
<ul>
  <li>Architecture migration on schedule for next release.</li>
  <li>New collaboration engine tested and deployed.</li>
</ul>
<h2>3. Action Items</h2>
<ul data-type="taskList">
  <li data-type="taskItem"><label><input type="checkbox"></label><div>Follow up on database indexes</div></li>
  <li data-type="taskItem"><label><input type="checkbox"></label><div>Review pull request for export service</div></li>
  <li data-type="taskItem"><label><input type="checkbox"></label><div>Schedule customer feedback session</div></li>
</ul>`,
    'project-proposal': `<h1>Project Proposal: NextGen Cloud Collaboration</h1>
<p><em>Prepared by: DocuEase Product Team</em></p>
<hr>
<h2>Executive Summary</h2>
<p>This proposal outlines the initiative to build high-performance real-time collaboration with instant guest access and enterprise account persistence.</p>
<h2>Project Objectives</h2>
<ul>
  <li>Provide sub-second real-time multi-cursor document editing.</li>
  <li>Ensure 99.9% uptime with independent client/server architectures.</li>
  <li>Offer export capabilities across PDF, Word, and Markdown.</li>
</ul>
<h2>Timeline & Milestones</h2>
<p>Phase 1: Core Editor (Month 1) · Phase 2: Real-time Engine (Month 2) · Phase 3: Production Deploy (Month 3)</p>
<h2>Budget & Resources</h2>
<p>Estimated infrastructure and developer requirements...</p>`,
    resume: `<h1>Alex Johnson</h1>
<p><strong>Senior Software Engineer</strong> | alex.johnson@example.com | (555) 019-2834 | San Francisco, CA</p>
<hr>
<h2>Professional Summary</h2>
<p>Full-stack software architect with 6+ years of experience building high-scale cloud platforms, distributed systems, and modern rich text collaborative tools.</p>
<h2>Experience</h2>
<h3>Lead Engineer &bull; CloudTech Inc.</h3>
<p><em>Jan 2023 &ndash; Present</em></p>
<ul>
  <li>Led team of 8 engineers architecting real-time collaboration platforms serving 200k+ active users.</li>
  <li>Reduced document synchronization latency by 45% using CRDTs and WebSockets.</li>
</ul>
<h2>Skills</h2>
<p><strong>Languages:</strong> JavaScript, TypeScript, Python</p>
<p><strong>Frameworks:</strong> React, Node.js, Express, MongoDB, Vite</p>
<h2>Education</h2>
<p><strong>B.S. in Computer Science</strong> &bull; University of Technology &bull; 2016 - 2020</p>`,
    'weekly-report': `<h1>Weekly Status Report</h1>
<p><strong>Week Ending:</strong> ${new Date().toLocaleDateString()} &bull; <strong>Lead:</strong> Product Engineering</p>
<hr>
<h2>Highlights & Key Accomplishments</h2>
<ul>
  <li>Completed Google Docs clone feature set with table and image support.</li>
  <li>Configured seamless split deployment for Vercel and Render.</li>
</ul>
<h2>Current Sprint Goals</h2>
<ul data-type="taskList">
  <li data-type="taskItem"><label><input type="checkbox" checked></label><div>Verify cross-origin JWT cookie fallback</div></li>
  <li data-type="taskItem"><label><input type="checkbox"></label><div>Conduct load testing on WebSocket rooms</div></li>
</ul>
<h2>Risks & Blockers</h2>
<p>None identified at this time.</p>`,
    presentation: `<h1>Product Launch Presentation</h1>
<p><strong>Presented by: Product Team</strong></p>
<p><em>Audience / Theme: Stakeholders & Engineering</em></p>
<hr>
<h2>Slide 1: Agenda</h2>
<ul>
  <li>Problem statement</li>
  <li>Solution overview</li>
  <li>Roadmap & next steps</li>
</ul>
<hr>
<h2>Slide 2: The Problem</h2>
<ul>
  <li>Fragmented document workflows</li>
  <li>No real-time collaboration for guests</li>
</ul>
<hr>
<h2>Slide 3: Our Solution</h2>
<ul>
  <li>CRDT-based multi-user editor</li>
  <li>Guest + authenticated modes</li>
  <li>Multi-format export including PPTX</li>
</ul>
<hr>`
  };
  return statics[templateId] ?? '';
};
