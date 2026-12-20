import { useEffect, useState } from 'react'
import { getProducts, createProduct, updateProduct, deleteProduct, getCategories } from './api'

const emptyForm = { name: '', description: '', price: '', categoryId: '1', quantity: '' }

export default function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadData() {
    try {
      setError('')
      const [p, c] = await Promise.all([getProducts(), getCategories()])
      setProducts(p); setCategories(c)
    } catch { setError('Unable to load data. Check that all Spring Boot services are running.') }
    finally { setLoading(false) }
  }
  useEffect(() => { loadData() }, [])

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function reset() { setForm(emptyForm); setEditingId(null) }

  async function submit(e) {
    e.preventDefault()
    if (!form.name.trim() || form.price === '' || form.quantity === '') {
      setError('Please enter product name, price and quantity.'); return
    }
    const payload = { ...form, price: Number(form.price), quantity: Number(form.quantity), categoryId: Number(form.categoryId) }
    try {
      setError('')
      if (editingId) await updateProduct(editingId, payload)
      else await createProduct(payload)
      reset(); await loadData()
    } catch { setError('Could not save product. Please verify the entered values and backend services.') }
  }

  function edit(product) {
    setEditingId(product.id)
    setForm({ name: product.name, description: product.description || '', price: String(product.price),
      categoryId: String(product.categoryId), quantity: String(product.quantity) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function remove(id) {
    if (!window.confirm('Delete this product?')) return
    try { await deleteProduct(id); await loadData() }
    catch { setError('Could not delete product.') }
  }

  const categoryName = id => categories.find(c => c.id === id)?.name || 'Unknown'
  return <main className="container">
    <header><div><p className="eyebrow">INVENTORY WORKSPACE</p><h1>Product Management</h1><p className="sub">Create, update and manage your products.</p></div><div className="count"><strong>{products.length}</strong><span>Products</span></div></header>
    {error && <div className="alert">{error}</div>}
    <section className="panel">
      <h2>{editingId ? 'Edit product' : 'Add a product'}</h2>
      <form onSubmit={submit} className="form-grid">
        <label>Product name<input name="name" value={form.name} onChange={change} placeholder="e.g. Wireless Mouse" /></label>
        <label>Category<select name="categoryId" value={form.categoryId} onChange={change}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label>Price (₹)<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} placeholder="799" /></label>
        <label>Quantity<input name="quantity" type="number" min="0" value={form.quantity} onChange={change} placeholder="25" /></label>
        <label className="wide">Description<textarea name="description" value={form.description} onChange={change} placeholder="Short product description" rows="2" /></label>
        <div className="actions wide"><button className="primary" type="submit">{editingId ? 'Save changes' : 'Add product'}</button>{editingId && <button className="secondary" type="button" onClick={reset}>Cancel</button>}</div>
      </form>
    </section>
    <section className="list-section"><div className="section-heading"><div><h2>Products</h2><p>All products currently in the catalog</p></div></div>
      {loading ? <p className="empty">Loading products…</p> : products.length === 0 ? <p className="empty">No products yet. Add your first product above.</p> :
      <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Qty</th><th>Actions</th></tr></thead>
      <tbody>{products.map(p => <tr key={p.id}><td><strong>{p.name}</strong><small>{p.description}</small></td><td>{categoryName(p.categoryId)}</td><td>₹{Number(p.price).toLocaleString('en-IN')}</td><td>{p.quantity}</td><td><div className="row-actions"><button className="edit" onClick={() => edit(p)}>Edit</button><button className="delete" onClick={() => remove(p.id)}>Delete</button></div></td></tr>)}</tbody></table></div>}
    </section>
    <footer>Demo uses static in-memory data. Changes reset when the product service restarts.</footer>
  </main>
}
