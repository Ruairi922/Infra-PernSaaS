import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { useToast } from '../components/Toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/input';
import Textarea from '../components/ui/Textarea';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Layout from '../components/Layout';

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso)) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Notes() {
  const { show, Toast } = useToast();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('new');

  const load = async () => {
    const { notes } = await api('/notes');
    setNotes(notes);
  };

  useEffect(() => {
    load().catch(() => show('Failed to load notes', 'error'));
  }, []);

  const create = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    try {
      await api('/notes', { method: 'POST', body: JSON.stringify({ title, body }) });
      setTitle('');
      setBody('');
      await load();
      show('Note added');
    } catch {
      show('Failed to add note', 'error');
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (n) => {
    setEditingId(n.id);
    setEditTitle(n.title);
    setEditBody(n.body || '');
  };

  const saveEdit = async (id) => {
    setLoading(true);
    try {
      await api(`/notes/${id}`, { method: 'PUT', body: JSON.stringify({ title: editTitle, body: editBody }) });
      setEditingId(null);
      await load();
      show('Note updated');
    } catch {
      show('Failed to update', 'error');
    } finally {
      setLoading(false);
    }
  };

  const cancelEdit = () => setEditingId(null);

  const del = async (id) => {
    setLoading(true);
    try {
      await api(`/notes/${id}`, { method: 'DELETE' });
      await load();
      show('Deleted');
    } catch {
      show('Failed to delete', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filtered = notes
    .filter((n) => {
      const q = query.toLowerCase().trim();
      if (!q) return true;
      return (
        n.title?.toLowerCase().includes(q) ||
        n.body?.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sort === 'title') return (a.title || '').localeCompare(b.title || '');
      if (sort === 'old') return new Date(a.created_at) - new Date(b.created_at);
      return new Date(b.created_at) - new Date(a.created_at);
    });

  return (
    <Layout>
      <h1 className="text-3xl font-semibold mb-4">Notes</h1>

      {/* Add Note */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Add a note</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={create} className="space-y-3">
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Textarea rows="4" placeholder="Body (optional)" value={body} onChange={(e) => setBody(e.target.value)} />
            <Button variant="primary" disabled={loading}>
              {loading ? 'Working…' : 'Add Note'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Search + Sort */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Input
          className="flex-1 min-w-[220px]"
          placeholder="Search notes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="select max-w-[180px]"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="new">Newest</option>
          <option value="old">Oldest</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      {/* Notes List */}
      <ul className="space-y-3">
        {filtered.map((n) => (
          <li key={n.id}>
            <Card>
              {editingId === n.id ? (
                <div className="space-y-2">
                  <Input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                  <Textarea rows="3" value={editBody} onChange={(e) => setEditBody(e.target.value)} />
                  <div className="flex gap-2">
                    <Button onClick={() => saveEdit(n.id)} disabled={loading}>Save</Button>
                    <Button onClick={cancelEdit} variant="subtle">Cancel</Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <div className="font-semibold">{n.title}</div>
                    <div className="text-xs text-gray-500">{timeAgo(n.created_at)}</div>
                  </div>
                  {n.body && <div className="text-sm mt-1 whitespace-pre-wrap">{n.body}</div>}
                  <div className="mt-2 flex gap-3 text-sm">
                    <Button onClick={() => startEdit(n)} variant="subtle">Edit</Button>
                    <Button onClick={() => del(n.id)} variant="subtle" className="text-red-600">Delete</Button>
                  </div>
                </>
              )}
            </Card>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="text-sm text-gray-500 text-center">No matching notes.</li>
        )}
      </ul>

      <Toast />
    </Layout>
  );
}
