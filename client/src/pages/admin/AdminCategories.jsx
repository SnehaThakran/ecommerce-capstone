import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import ConfirmModal from '../../components/ConfirmModal';

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const load = useCallback(() => {
    api
      .get('/categories')
      .then((r) => setCategories(r.data.categories))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error('Category name is required');
    try {
      await api.post('/categories', { name: name.trim() });
      setName('');
      toast.success('Category added');
      load();
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const save = async (id) => {
    if (!editName.trim()) return toast.error('Category name is required');
    try {
      await api.put(`/categories/${id}`, { name: editName.trim() });
      setEditId(null);
      toast.success('Category updated');
      load();
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/categories/${deleteId}`);
      toast.success('Category deleted');
      load();
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Categories</h1>
      <form onSubmit={add} className="mb-4 flex gap-2">
        <input className="flex-1 rounded border bg-white px-3 py-2 text-sm" placeholder="New category name"
          value={name} onChange={(e) => setName(e.target.value)} />
        <button className="rounded bg-indigo-600 px-4 py-2 text-sm text-white">Add</button>
      </form>

      {categories.length === 0 ? (
        <EmptyState message="No categories yet." />
      ) : (
        <div className="space-y-2">
          {categories.map((c) => (
            <div key={c._id} className="flex items-center justify-between rounded-lg bg-white p-3 shadow">
              {editId === c._id ? (
                <input className="mr-3 flex-1 rounded border px-2 py-1 text-sm" value={editName}
                  onChange={(e) => setEditName(e.target.value)} />
              ) : (
                <span>{c.name}</span>
              )}
              <div className="space-x-3 text-sm">
                {editId === c._id ? (
                  <>
                    <button onClick={() => save(c._id)} className="text-indigo-600">Save</button>
                    <button onClick={() => setEditId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { setEditId(c._id); setEditName(c.name); }} className="text-indigo-600">Edit</button>
                    <button onClick={() => setDeleteId(c._id)} className="text-red-600">Delete</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteId)}
        title="Delete category?"
        message="A category that still has products cannot be deleted."
        onConfirm={remove}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}