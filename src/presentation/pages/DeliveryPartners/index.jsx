import React, { useEffect, useState } from 'react';
import { deliveryPartnerRepository } from '../../../infrastructure/repositories/deliveryPartnerRepository';
import { orderRepository } from '../../../infrastructure/repositories/orderRepository';
import { v4 as uuidv4 } from 'uuid';

const DeliveryPartnersPage = () => {
  const [partners, setPartners] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', contact: '', isActive: true });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPartners = async () => {
    const data = await deliveryPartnerRepository.getAll();
    setPartners([...data]);
  };

  useEffect(() => {
    fetchPartners();
    orderRepository.getAll().then(setOrders);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (!form.name.trim() || !form.contact.trim()) {
        setError('Name and contact are required.');
        setLoading(false);
        return;
      }
      await deliveryPartnerRepository.create({
        id: uuidv4(),
        name: form.name.trim(),
        contact: form.contact.trim(),
        isActive: form.isActive,
      });
      setForm({ name: '', contact: '', isActive: true });
      fetchPartners();
    } catch (err) {
      setError('Failed to add partner.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '32px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1, color: '#2e1065', margin: 0, textShadow: '0 2px 24px #00e0d322' }}>
          Delivery Partners
        </h1>
        <div style={{ fontWeight: 500, color: '#00e0d3', fontSize: 18, letterSpacing: 1, opacity: 0.85 }}>
          {partners.length} partner{partners.length !== 1 ? 's' : ''}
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
        <h2 style={{ fontWeight: 700, fontSize: 24, marginBottom: 8, color: '#2e1065' }}>Add Delivery Partner</h2>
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
            name="contact"
            placeholder="Contact"
            value={form.contact}
            onChange={handleChange}
            required
            style={{ flex: '1 1 180px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500 }}>
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              style={{ marginRight: 6 }}
            />
            Active
          </label>
          <button type="submit" className="btn" disabled={loading} style={{ padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, background: '#2e1065', color: '#fff', border: 'none', boxShadow: '0 2px 12px #00e0d311', cursor: 'pointer', transition: 'background 0.18s', minWidth: 110 }}>
            {loading ? 'Adding...' : 'Add Partner'}
          </button>
        </form>
        {error && <div style={{ color: '#ef4444', fontWeight: 600, marginTop: 10 }}>{error}</div>}
      </div>
      {partners.length === 0 ? (
        <div style={{ color: '#636e72', fontWeight: 500, fontSize: 18 }}>No delivery partners found.</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: 32,
        }}>
          {partners.map(partner => (
            <div
              key={partner.id}
              style={{
                background: 'rgba(255,255,255,0.92)',
                borderRadius: 24,
                boxShadow: '0 4px 32px #2e106522',
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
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
              <div style={{ fontWeight: 700, fontSize: 22, color: '#2e1065', marginBottom: 2 }}>{partner.name}</div>
              <div style={{ color: '#00e0d3', fontWeight: 500, fontSize: 16 }}>{partner.contact}</div>
              <span style={{
                display: 'inline-block',
                padding: '4px 16px',
                borderRadius: 16,
                background: partner.isActive ? '#00e0d3' : '#ef4444',
                color: '#fff',
                fontWeight: 600,
                fontSize: 14,
                marginBottom: 4,
                marginTop: 4,
                width: 90,
                textAlign: 'center',
              }}>
                {partner.isActive ? 'Active' : 'Inactive'}
              </span>
              <div style={{ fontWeight: 600, fontSize: 15, marginTop: 6, color: '#6366f1' }}>Assigned Orders</div>
              {orders.filter(o => o.deliveryPartnerId === partner.id).length === 0 ? (
                <div style={{ color: '#636e72', fontWeight: 500, fontSize: 15 }}>No orders assigned.</div>
              ) : (
                <ul style={{ paddingLeft: 24, margin: 0 }}>
                  {orders.filter(o => o.deliveryPartnerId === partner.id).map(o => (
                    <li key={o.id} style={{ fontSize: 15, color: '#222', marginBottom: 2 }}>
                      Order #{o.id} — Product: {o.productId}, User: {o.userId}, Qty: {o.quantity}, Status: {o.status}
                    </li>
                  ))}
                </ul>
              )}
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

export default DeliveryPartnersPage;
