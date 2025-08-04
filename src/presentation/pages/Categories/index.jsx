import React, { useEffect, useState } from 'react';
import { categoryRepository } from '../../../infrastructure/repositories/categoryRepository';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    categoryRepository.getAll().then(data => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  const filtered = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name is required.');
      return;
    }
    setError(null);
    await categoryRepository.create({ id: Date.now().toString(), name: form.name.trim() });
    setForm({ name: '' });
    setLoading(true);
    categoryRepository.getAll().then(data => {
      setCategories(data);
      setLoading(false);
    });
  };

  return (
    <div style={{ padding: '32px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1, color: '#2e1065', margin: 0, textShadow: '0 2px 24px #00e0d322' }}>
          Categories
        </h1>
        <div style={{ fontWeight: 500, color: '#00e0d3', fontSize: 18, letterSpacing: 1, opacity: 0.85 }}>
          {filtered.length} categor{filtered.length === 1 ? 'y' : 'ies'}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            padding: '12px 18px',
            borderRadius: 12,
            border: 'none',
            background: 'rgba(46,16,101,0.08)',
            minWidth: 220,
            fontSize: 16,
            outline: 'none',
            boxShadow: '0 2px 12px #00e0d311',
            transition: 'box-shadow 0.2s',
          }}
        />
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 12 }}>
          <input
            type="text"
            name="name"
            placeholder="New category name"
            value={form.name}
            onChange={handleChange}
            style={{ padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', minWidth: 180, fontSize: 16 }}
          />
          <button className="btn" type="submit" style={{ padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, background: '#2e1065', color: '#fff', border: 'none', boxShadow: '0 2px 12px #00e0d311', cursor: 'pointer', transition: 'background 0.18s' }}>
            Add
          </button>
        </form>
      </div>
      {error && <div style={{ color: '#ef4444', fontWeight: 600, marginBottom: 10 }}>{error}</div>}
      {loading ? (
        <div style={{ color: '#6366f1', fontWeight: 600, fontSize: 20 }}>Loading categories...</div>
      ) : filtered.length === 0 ? (
        <div style={{ color: '#636e72', fontWeight: 500, fontSize: 18 }}>No categories found.</div>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 18,
          marginTop: 8,
        }}>
          {filtered.map(c => (
            <div
              key={c.id}
              style={{
                background: 'rgba(255,255,255,0.92)',
                borderRadius: 16,
                boxShadow: '0 4px 24px #2e106522',
                padding: '14px 32px',
                fontWeight: 700,
                fontSize: 18,
                color: '#2e1065',
                display: 'inline-block',
                transition: 'transform 0.16s cubic-bezier(.6,-0.28,.74,.05)',
                cursor: 'pointer',
                border: '2px solid transparent',
                outline: 'none',
                willChange: 'transform',
                letterSpacing: 1,
              }}
              tabIndex={0}
              onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.045)')}
              onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
              onFocus={e => (e.currentTarget.style.transform = 'scale(1.045)')}
              onBlur={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {c.name}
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

export default CategoriesPage;
