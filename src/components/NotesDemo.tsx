import React, { useEffect, useState } from 'react';

type Note = {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
};

const emptyForm = { title: '', content: '' };

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const note = value as Partial<Note>;
  return (
    typeof note.id === 'number' &&
    Number.isFinite(note.id) &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    typeof note.updatedAt === 'string'
  );
}

const NotesDemo = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const loadNotes = async () => {
    setLoading(true);
    try {
      const response = await fetch('/notes', { cache: 'no-store' });
      const data = await response.json();
      setNotes(Array.isArray(data) ? data.filter(isNote) : []);
    } catch {
      setStatus('Could not load notes. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      setStatus('Please enter both a title and content.');
      return;
    }

    const isEditing = editingId !== null;
    const url = isEditing ? `/notes/${editingId}` : '/notes';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const error = await response.json();
        setStatus(error.message || 'Something went wrong.');
        return;
      }

      const savedNote = await response.json();

      if (!isNote(savedNote)) {
        setStatus('Note saved. Refreshing the list...');
        resetForm();
        await loadNotes();
        return;
      }

      setNotes((prev) =>
        isEditing
          ? prev.map((note) => (note.id === savedNote.id ? savedNote : note))
          : [savedNote, ...prev]
      );
      setStatus(isEditing ? 'Note updated.' : 'Note created.');
      resetForm();
    } catch {
      setStatus('Request failed. Check that the API server is running.');
    }
  };

  const handleEdit = (note: Note) => {
    setEditingId(note.id);
    setForm({ title: note.title || '', content: note.content || '' });
    setStatus('');
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`/notes/${id}`, { method: 'DELETE' });

      if (!response.ok) {
        setStatus('Could not delete the note.');
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      setNotes((prev) => prev.filter((note) => note.id !== id));
      setStatus('Note deleted.');
    } catch {
      setStatus('Delete request failed.');
    }
  };

  return (
    <div className="notes-demo">
      <div className="notes-demo__header">
        <h2>Notes API Demo</h2>
        <p>
          Try the in-memory REST API directly from the browser. Data resets when
          the server restarts.
        </p>
      </div>

      <form className="notes-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Patient follow-up reminder"
        />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={4}
          value={form.content}
          onChange={handleChange}
          placeholder="Schedule verification review for uploaded records."
        />

        <div className="notes-form__actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Note' : 'Create Note'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {status && <p className="notes-status">{status}</p>}

      <div className="notes-list">
        <div className="notes-list__header">
          <h3>Saved Notes</h3>
          <span>{notes.length} total</span>
        </div>

        {loading ? (
          <p className="notes-empty">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="notes-empty">No notes yet. Create one above.</p>
        ) : (
          notes.map((note) => (
            <article key={note.id} className="note-card">
              <div>
                <h4>{note.title}</h4>
                <p>{note.content}</p>
                <small>
                  Updated {new Date(note.updatedAt).toLocaleString()}
                </small>
              </div>
              <div className="note-card__actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleEdit(note)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(note.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default NotesDemo;
