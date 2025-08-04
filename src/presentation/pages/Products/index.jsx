import React, { useEffect, useState } from 'react';
import { productRepository } from '../../../infrastructure/repositories/productRepository';
import { v4 as uuidv4 } from 'uuid';

const initialForm = { name: '', description: '', price: '', category: '', imageUrl: '', available: false };

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const data = await productRepository.getAll();
    setProducts([...data]);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await productRepository.update(editingId, { ...form, price: Number(form.price), available: Boolean(form.available) });
    } else {
      await productRepository.create({
        id: uuidv4(),
        ...form,
        price: Number(form.price),
        available: Boolean(form.available),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    setForm(initialForm);
    setEditingId(null);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price !== undefined ? String(product.price) : '',
      category: product.category || '',
      imageUrl: product.imageUrl || '',
      available: product.available || false
    });
    setEditingId(product.id);
  };


  const handleDelete = async (id) => {
    await productRepository.delete(id);
    fetchProducts();
  };

  return (
    <div style={{ padding: '32px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1, color: '#2e1065', margin: 0, textShadow: '0 2px 24px #00e0d322' }}>
          Products
        </h1>
        <div style={{ fontWeight: 500, color: '#00e0d3', fontSize: 18, letterSpacing: 1, opacity: 0.85 }}>
          {products.length} product{products.length !== 1 ? 's' : ''}
        </div>
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.88)',
        borderRadius: 24,
        boxShadow: '0 4px 32px #2e106522',
        padding: '28px 32px',
        marginBottom: 32,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
            style={{ flex: '1 1 180px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(46,16,101,0.08)', fontSize: 16 }}
          />
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            style={{ flex: '2 1 260px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
            style={{ flex: '1 1 120px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            style={{ flex: '1 1 120px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(46,16,101,0.08)', fontSize: 16 }}
          />
          <input
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
            style={{ flex: '2 1 200px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
            <input
              name="available"
              type="checkbox"
              checked={form.available}
              onChange={e => setForm({ ...form, available: e.target.checked })}
              style={{ marginRight: 6 }}
            />
            Available
          </label>
          <button type="submit" className="btn" style={{ marginLeft: 12, padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, background: '#2e1065', color: '#fff', border: 'none', boxShadow: '0 2px 12px #00e0d311', cursor: 'pointer', transition: 'background 0.18s' }}>{editingId ? 'Update' : 'Add'} Product</button>
          {editingId && (
            <button type="button" className="btn" style={{ background: '#d1d5db', color: '#222', marginLeft: 8, padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => { setForm(initialForm); setEditingId(null); }}>
              Cancel
            </button>
          )}
        </form>
      </div>
      {products.length === 0 ? (
        <div style={{ color: '#636e72', fontWeight: 500, fontSize: 18 }}>No products found.</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 32,
        }}>
          {products.map(p => (
            <div
              key={p.id}
              style={{
                background: 'rgba(255,255,255,0.92)',
                borderRadius: 24,
                boxShadow: '0 4px 32px #2e106522',
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                position: 'relative',
                transition: 'transform 0.18s cubic-bezier(.6,-0.28,.74,.05)',
                cursor: 'pointer',
                border: '2px solid transparent',
                outline: 'none',
                willChange: 'transform',
              }}
              tabIndex={0}
              onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.025)')}
              onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
              onFocus={e => (e.currentTarget.style.transform = 'scale(1.025)')}
              onBlur={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                <div style={{ width: 64, height: 64, borderRadius: 16, background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: '0 2px 16px #00e0d322', border: '2px solid #fff' }}>
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ fontSize: 28, color: '#6366f1', fontWeight: 700 }}>{p.name ? p.name[0].toUpperCase() : '?'}</span>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 22, color: '#2e1065', marginBottom: 4 }}>{p.name}</div>
                  <div style={{ color: '#00e0d3', fontWeight: 500, fontSize: 16, marginBottom: 6 }}>{p.category}</div>
                  <div style={{ color: '#636e72', fontWeight: 500, fontSize: 15 }}>{p.description}</div>
                </div>
                <div style={{ fontWeight: 700, fontSize: 18, color: '#6366f1', marginLeft: 12 }}>${p.price}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 12 }}>
                <span style={{
                  display: 'inline-block',
                  padding: '4px 16px',
                  borderRadius: 16,
                  background: p.available ? '#00e0d3' : '#ef4444',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: 14,
                }}>
                  {p.available ? 'Available' : 'Unavailable'}
                </span>
                <button className="btn" style={{ marginRight: 8, padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: 15, background: '#6366f1', color: '#fff', border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn" style={{ background: '#ef4444', padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: 15, color: '#fff', border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <footer style={{ marginTop: 48, textAlign: 'center', color: '#2e1065', opacity: 0.7, fontWeight: 600, fontSize: 16, letterSpacing: 1 }}>
        &copy; {new Date().getFullYear()} Univerza — Built by Mohammed Moiz
      </footer>
    </div>
  );
};

export default ProductsPage;
