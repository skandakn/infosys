import React, { useState } from 'react';
import { BrandMark } from './BrandMark';

export function CustomizePage({ certData, onSave, onCancel }) {
  const [form, setForm] = useState(certData);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={{ minHeight: '100dvh', backgroundColor: '#f3f3ee' }}>
      <header
        style={{
          height: 56,
          backgroundColor: '#000028',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <BrandMark variant="nav" />
        <button
          onClick={onCancel}
          style={{
            background: 'none',
            border: 'none',
            color: '#61edc8',
            fontWeight: 600,
            fontSize: 13.5,
            cursor: 'pointer',
          }}
        >
          Done
        </button>
      </header>

      <form onSubmit={handleSubmit} style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ fontSize: 17, color: '#000028' }}>Assignment Details</h2>
        {[
          { key: 'recipient', label: 'Recipient Name' },
          { key: 'course', label: 'Course Title' },
          { key: 'completedOn', label: 'Completion Date' },
          { key: 'issuedOn', label: 'Issued Date' },
          { key: 'duration', label: 'Duration' },
          { key: 'author', label: 'Author Name' },
        ].map((field) => (
          <label key={field.key} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
            <span style={{ fontWeight: 600, color: '#000028' }}>{field.label}</span>
            <input
              type="text"
              value={form[field.key]}
              onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
              style={{
                padding: '10px 12px',
                borderRadius: 6,
                border: '1px solid #b5b7c8',
                fontSize: 14,
              }}
            />
          </label>
        ))}

        <button
          type="submit"
          style={{
            marginTop: 8,
            height: 44,
            borderRadius: 6,
            border: 'none',
            backgroundColor: '#61edc8',
            color: '#000028',
            fontWeight: 700,
            fontSize: 15,
            cursor: 'pointer',
          }}
        >
          Save &amp; Return to Course
        </button>
      </form>
    </div>
  );
}
