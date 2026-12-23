const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Configure teacher-approved resources in Render with APPROVED_SITES as a JSON array.
// Example: [{"name":"Khan Academy","url":"https://www.khanacademy.org","subject":"Math"}]
const defaultSites = [
  { name: 'Khan Academy', url: 'https://www.khanacademy.org', subject: 'Math & science', description: 'Lessons and practice across many school subjects.' },
  { name: 'NASA', url: 'https://www.nasa.gov', subject: 'Science', description: 'Space, Earth science, missions, and research.' },
  { name: 'Smithsonian Learning Lab', url: 'https://learninglab.si.edu', subject: 'History & arts', description: 'Explore museum collections and learning materials.' },
  { name: 'Library of Congress', url: 'https://www.loc.gov', subject: 'Research', description: 'Primary sources, photographs, maps, and historical documents.' }
];

function getApprovedSites() {
  if (!process.env.APPROVED_SITES) return defaultSites;
  try {
    const parsed = JSON.parse(process.env.APPROVED_SITES);
    if (!Array.isArray(parsed)) throw new Error('APPROVED_SITES must be a JSON array');
    return parsed.filter(site => site && typeof site.name === 'string' && typeof site.url === 'string' && /^https:\/\//i.test(site.url));
  } catch (err) {
    console.error('Invalid APPROVED_SITES environment variable:', err.message);
    return defaultSites;
  }
}

app.get('/api/sites', (req, res) => res.json({ sites: getApprovedSites() }));

app.post('/api/requests', (req, res) => {
  const { siteName, url, reason, className } = req.body || {};
  if (![siteName, url, reason].every(v => typeof v === 'string' && v.trim())) {
    return res.status(400).json({ error: 'Please provide a website name, URL, and reason.' });
  }
  let parsed;
  try { parsed = new URL(url); } catch { return res.status(400).json({ error: 'Please enter a valid website URL.' }); }
  if (parsed.protocol !== 'https:') return res.status(400).json({ error: 'Please use an HTTPS website address.' });
  if (siteName.length > 100 || url.length > 500 || reason.length > 1000 || (className || '').length > 120) {
    return res.status(400).json({ error: 'One of the fields is too long.' });
  }
  // Demo workflow: requests are recorded in Render logs for a teacher/admin to review.
  // This portal does not fetch, relay, or proxy the requested website.
  console.log('EDUCATIONAL ACCESS REQUEST', JSON.stringify({
    siteName: siteName.trim(), url: parsed.toString(), reason: reason.trim(),
    className: typeof className === 'string' ? className.trim() : '',
    submittedAt: new Date().toISOString()
  }));
  res.json({ ok: true, message: 'Request submitted for teacher review. This demo does not automatically unblock websites.' });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(PORT, '0.0.0.0', () => console.log(`Classroom Access Hub running on port ${PORT}`));
