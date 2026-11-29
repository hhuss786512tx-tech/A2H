// Turns a plain-text email body into the minimal HTML that a personal email
// client would send: one <div> per line, links auto-linked, no styling,
// no bold, no images. Used for lead auto-replies so they read (to people
// and to Gmail's tab classifier) like a one-to-one note, not a campaign.

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const linkify = (escaped) =>
  escaped.replace(/https:\/\/[^\s<]+/g, (url) => `<a href="${url}">${url}</a>`);

function textToHtml(text) {
  return String(text)
    .split('\n')
    .map((line) => (line.trim() ? `<div>${linkify(escapeHtml(line))}</div>` : '<div><br></div>'))
    .join('\n');
}

module.exports = { textToHtml, escapeHtml };
