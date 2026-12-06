import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import ConfirmModal from '../../components/ConfirmModal';

const empty = { name: '', description: '', price: '', stock: '', category: '', image: '', status: 'active' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [deleteId, setDeleteId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(() => {
    api
      .get('/products/admin/all')
      .then((r) => setProducts(r.data.products))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    api.get('/categories').then((r) => setCategories(r.data.categories)).catch(() => {});
  }, [load]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!(Number(form.price) > 0)) e.price = 'Price must be greater than 0';
    if (form.stock === '' || Number(form.stock) < 0) e.stock = 'Stock must be 0 or more';
    if (!form.category) e.category = 'Choose a category';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const startAdd = () => {
    setEditId(null);
    setForm(empty);
    setErrors({});
    setShowForm(true);
  };

  const startEdit = (p) => {
    setEditId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      category: p.category?._id || '',
      image: p.images?.[0] || '',
      status: p.status,
    });
    setErrors({});
    setShowForm(true);
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      status: form.status,
      images: form.image.trim() ? [form.image.trim()] : [],
    };
    try {
      if (editId) {
        await api.put(`/products/${editId}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      setShowForm(false);
      setEditId(null);
      setForm(empty);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const remove = async () => {
    try {
      await api.delete(`/products/${deleteId}`);
      toast.success('Product deleted');
      load();
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setDeleteId(null);
    }
  };

  const input = 'mt-1 w-full rounded border px-3 py-2 text-sm';
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <button onClick={startAdd} className="rounded bg-indigo-600 px-4 py-2 text-sm text-white">
          Add product
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} noValidate className="mb-6 grid gap-3 rounded-lg bg-white p-4 shadow sm:grid-cols-2">
          <h2 className="font-semibold sm:col-span-2">{editId ? 'Edit product' : 'New product'}</h2>
          <label className="text-sm">Name
            <input className={input} value={form.name} onChange={set('name')} />
            {errors.name && <span className="text-xs text-red-600">{errors.name}</span>}
          </label>
          <label className="text-sm">Category
            <select className={input} value={form.category} onChange={set('category')}>
              <option value="">Select category</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            {errors.category && <span className="text-xs text-red-600">{errors.category}</span>}
          </label>
          <label className="text-sm">Price (₹)
            <input type="number" className={input} value={form.price} onChange={set('price')} />
            {errors.price && <span className="text-xs text-red-600">{errors.price}</span>}
          </label>
          <label className="text-sm">Stock
            <input type="number" className={input} value={form.stock} onChange={set('stock')} />
            {errors.stock && <span className="text-xs text-red-600">{errors.stock}</span>}
          </label>
          <label className="text-sm sm:col-span-2">Image URL
            <input className={input} value={form.image} onChange={set('image')} placeholder="https://..." />
          </label>
          <label className="text-sm sm:col-span-2">Description
            <textarea className={input} rows="3" value={form.description} onChange={set('description')} />
            {errors.description && <span className="text-xs text-red-600">{errors.description}</span>}
          </label>
          <label className="text-sm">Status
            <select className={input} value={form.status} onChange={set('status')}>
              <option value="active">Active</option>
              <option value="inactive">Inactive (hidden)</option>
            </select>
          </label>
          <div className="flex items-end gap-2">
            <button className="rounded bg-indigo-600 px-4 py-2 text-sm text-white">Save</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded border px-4 py-2 text-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-lg bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="flex items-center gap-2 p-3">
                  <img src={p.images?.[0]} alt="" className="h-10 w-10 rounded object-cover" />
                  {p.name}
                </td>
                <td className="p-3">{p.category?.name}</td>
                <td className="p-3">₹{p.price}</td>
                <td className={`p-3 ${p.stock <= 5 ? 'font-bold text-red-600' : ''}`}>{p.stock}</td>
                <td className="p-3">{p.status}</td>
                <td className="space-x-3 p-3">
                  <button onClick={() => startEdit(p)} className="text-indigo-600">Edit</button>
                  <button onClick={() => setDeleteId(p._id)} className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={Boolean(deleteId)}
        title="Delete product?"
        message="This product will be permanently deleted."
        onConfirm={remove}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}