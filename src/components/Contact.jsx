import React, { useState } from 'react';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzb03TfVcOFvDozjI_PAD9ZAjffE_Ku20t98AZCwKJlNiaw7YNWqE6Sb67igFDFVj7X/exec';

export default function Contact({ onBack, t }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setStatus('error');
      setFeedback('Please fill in all fields.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(trimmed),
      });

      setFormData({ name: '', email: '', message: '' });
      setStatus('success');
      setFeedback(t.contactSuccess || 'Message sent! Thank you for reaching out.');
    } catch (_) {
      setStatus('error');
      setFeedback(t.contactError || 'Failed to send message. Please try again.');
    }
  };

  return (
    <div className="section" style={{ paddingTop: '4rem', paddingBottom: '6rem', minHeight: '80vh' }}>
      <button type="button" className="btn btn-outline" onClick={onBack} style={{ marginBottom: '2rem' }}>
        {t.backBtn}
      </button>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '0.5rem' }}>{t.contactTitle}</h2>
        <p style={{ textAlign: 'center', color: 'var(--ink-soft)', marginBottom: '2rem' }}>{t.contactSub}</p>

        <form
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            background: 'var(--white)',
            padding: '2rem',
            borderRadius: 'var(--radius)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--shadow-sm)',
          }}
          onSubmit={handleSubmit}
        >
          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              {t.contactName}
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={status === 'submitting'}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--green-50)',
                color: 'var(--ink)',
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              {t.contactEmail}
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={status === 'submitting'}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--green-50)',
                color: 'var(--ink)',
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              {t.contactMessage}
            </label>
            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              disabled={status === 'submitting'}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '8px',
                border: '1px solid var(--line)',
                background: 'var(--green-50)',
                color: 'var(--ink)',
                fontFamily: 'inherit',
              }}
              required
            ></textarea>
          </div>

          {feedback && (
            <p
              role="status"
              style={{
                margin: 0,
                fontSize: '0.9rem',
                fontWeight: '500',
                color: status === 'success' ? 'var(--green-800)' : '#c0392b',
              }}
            >
              {feedback}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === 'submitting'}
            style={{ marginTop: '0.5rem', cursor: status === 'submitting' ? 'not-allowed' : 'pointer' }}
          >
            {status === 'submitting' ? (t.contactSending || 'Sending...') : t.contactSend}
          </button>
        </form>
      </div>
    </div>
  );
}