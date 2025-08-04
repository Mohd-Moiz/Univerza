import React, { useEffect, useState } from 'react';
import { orderRepository } from '../../../infrastructure/repositories/orderRepository';
import { deliveryPartnerRepository } from '../../../infrastructure/repositories/deliveryPartnerRepository';
import { v4 as uuidv4 } from 'uuid';

const initialForm = { productId: '', userId: '', quantity: '', total: '', status: 'pending' };

const statusColors = {
  pending: '#f59e42',
  completed: '#00e0d3',
  cancelled: '#ef4444',
};

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [partners, setPartners] = useState([]);

  const fetchPartners = async () => {
    const data = await deliveryPartnerRepository.getAll();
    setPartners([...data]);
  };

  const fetchOrders = async () => {
    const data = await orderRepository.getAll();
    setOrders([...data]);
  };

  useEffect(() => { fetchOrders(); fetchPartners(); }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (editingId) {
      await orderRepository.update(editingId, { ...form, quantity: Number(form.quantity), total: Number(form.total) });
    } else {
      await orderRepository.create({
        id: uuidv4(),
        ...form,
        quantity: Number(form.quantity),
        total: Number(form.total),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    setForm(initialForm);
    setEditingId(null);
    fetchOrders();
  };

  const handleEdit = (order) => {
    setForm({
      productId: order.productId || '',
      userId: order.userId || '',
      quantity: order.quantity !== undefined ? String(order.quantity) : '',
      total: order.total !== undefined ? String(order.total) : '',
      status: order.status || 'pending'
    });
    setEditingId(order.id);
  };


  const handleDelete = async (id) => {
    await orderRepository.delete(id);
    fetchOrders();
  };

  return (
    <div style={{ padding: '32px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1, color: '#2e1065', margin: 0, textShadow: '0 2px 24px #00e0d322' }}>
          Orders
        </h1>
        <div style={{ fontWeight: 500, color: '#00e0d3', fontSize: 18, letterSpacing: 1, opacity: 0.85 }}>
          {orders.length} order{orders.length !== 1 ? 's' : ''}
        </div>
      </div>
      <div style={{ marginBottom: 12, color: '#636e72', fontWeight: 500, fontSize: 16 }}>
        Assign orders to Delivery Partners using the dropdown below.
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
            name="productId"
            placeholder="Product ID"
            value={form.productId}
            onChange={handleChange}
            required
            style={{ flex: '1 1 160px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(46,16,101,0.08)', fontSize: 16 }}
          />
          <input
            name="userId"
            placeholder="User ID"
            value={form.userId}
            onChange={handleChange}
            required
            style={{ flex: '1 1 160px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(46,16,101,0.08)', fontSize: 16 }}
          />
          <input
            name="quantity"
            type="number"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            required
            style={{ flex: '1 1 120px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <input
            name="total"
            type="number"
            placeholder="Total"
            value={form.total}
            onChange={handleChange}
            required
            style={{ flex: '1 1 120px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(0,224,211,0.08)', fontSize: 16 }}
          />
          <select name="status" value={form.status} onChange={handleChange} style={{ flex: '1 1 140px', padding: '12px 18px', borderRadius: 12, border: 'none', background: 'rgba(245,158,66,0.08)', fontSize: 16 }}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <button type="submit" className="btn" style={{ marginLeft: 12, padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, background: '#2e1065', color: '#fff', border: 'none', boxShadow: '0 2px 12px #00e0d311', cursor: 'pointer', transition: 'background 0.18s' }}>{editingId ? 'Update' : 'Add'} Order</button>
          {editingId && (
            <button type="button" className="btn" style={{ background: '#d1d5db', color: '#222', marginLeft: 8, padding: '12px 24px', borderRadius: 12, fontWeight: 700, fontSize: 16, border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => { setForm(initialForm); setEditingId(null); }}>
              Cancel
            </button>
          )}
        </form>
      </div>
      {orders.length === 0 ? (
        <div style={{ color: '#636e72', fontWeight: 500, fontSize: 18 }}>No orders found.</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: 32,
        }}>
          {orders.map(o => {
            const assignedPartner = o.deliveryPartnerId && partners.find(p => p.id === o.deliveryPartnerId);
            return (
              <div
                key={o.id}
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
                  <div style={{ fontWeight: 700, fontSize: 20, color: '#2e1065', flex: 1 }}>Product: {o.productId}</div>
                  <span style={{
                    display: 'inline-block',
                    padding: '4px 16px',
                    borderRadius: 16,
                    background: statusColors[o.status] || '#6366f1',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 14,
                  }}>
                    {o.status.charAt(0).toUpperCase() + o.status.slice(1)}
                  </span>
                </div>
                <div style={{ color: '#00e0d3', fontWeight: 500, fontSize: 16 }}>User: {o.userId}</div>
                <div style={{ color: '#636e72', fontWeight: 500, fontSize: 15 }}>Quantity: {o.quantity} | Total: {o.total}</div>
                <div style={{ fontWeight: 500, fontSize: 15 }}>
                  Delivery Partner: {assignedPartner ? (
                    <span style={{ color: '#1976d2', fontWeight: 600 }}>{assignedPartner.name}</span>
                  ) : (
                    <select
                      style={{ minWidth: 120, padding: 8, borderRadius: 10, border: '1px solid #d1d5db', fontSize: 15 }}
                      defaultValue=""
                      onChange={async (e) => {
                        const partnerId = e.target.value;
                        if (partnerId) {
                          await orderRepository.update(o.id, { deliveryPartnerId: partnerId });
                          fetchOrders();
                        }
                      }}
                    >
                      <option value="" disabled>
                        Assign Partner
                      </option>
                      {partners.filter(p => p.isActive).map(p => (
                        <option value={p.id} key={p.id}>{p.name}</option>
                      ))}
                    </select>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button className="btn" style={{ marginRight: 8, padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: 15, background: '#6366f1', color: '#fff', border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => handleEdit(o)}>Edit</button>
                  <button className="btn" style={{ background: '#ef4444', padding: '8px 20px', borderRadius: 10, fontWeight: 700, fontSize: 15, color: '#fff', border: 'none', cursor: 'pointer', transition: 'background 0.18s' }} onClick={() => handleDelete(o.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <footer style={{ marginTop: 48, textAlign: 'center', color: '#2e1065', opacity: 0.7, fontWeight: 600, fontSize: 16, letterSpacing: 1 }}>
        &copy; {new Date().getFullYear()} Univerza — Built by Mohammed Moiz
      </footer>
    </div>
  );
};

export default OrdersPage;
