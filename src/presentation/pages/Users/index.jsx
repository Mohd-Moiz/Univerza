import React, { useEffect, useState } from 'react';
import { userRepository } from '../../../infrastructure/repositories/userRepository';

// Unique avatar generator
function getInitials(name) {
  return name
    .split(' ')
    .map(w => w[0]?.toUpperCase() || '')
    .join('')
    .slice(0, 2);
}

const roleColors = {
  admin: '#2e1065',
  manager: '#00e0d3',
  customer: '#6366f1',
};

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  useEffect(() => {
    userRepository.getAll().then(data => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const filtered = users.filter(u => {
    const matchesSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter ? u.role === roleFilter : true;
    return matchesSearch && matchesRole;
  });

  return (
    <div style={{ padding: '32px 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: 1, color: '#2e1065', margin: 0, textShadow: '0 2px 24px #00e0d322' }}>
          Users
        </h1>
        <div style={{ fontWeight: 500, color: '#00e0d3', fontSize: 18, letterSpacing: 1, opacity: 0.85 }}>
          {filtered.length} user{filtered.length !== 1 ? 's' : ''}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        <input
          type="text"
          placeholder="Search by name or email"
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
        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          style={{
            padding: '12px 18px',
            borderRadius: 12,
            border: 'none',
            background: 'rgba(0,224,211,0.08)',
            minWidth: 160,
            fontSize: 16,
            outline: 'none',
            boxShadow: '0 2px 12px #00e0d311',
            transition: 'box-shadow 0.2s',
          }}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="customer">Customer</option>
        </select>
      </div>
      {loading ? (
        <div style={{ color: '#6366f1', fontWeight: 600, fontSize: 20 }}>Loading users...</div>
      ) : filtered.length === 0 ? (
        <div style={{ color: '#636e72', fontWeight: 500, fontSize: 18 }}>No users found.</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 32,
        }}>
          {filtered.map(u => (
            <div
              key={u.id}
              style={{
                background: 'rgba(255,255,255,0.85)',
                borderRadius: 24,
                boxShadow: '0 4px 32px #2e106522',
                padding: '28px 32px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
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
              {/* Avatar */}
              <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: `linear-gradient(135deg, #2e1065 60%, #00e0d3 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 800,
                fontSize: 22,
                boxShadow: '0 2px 16px #00e0d322',
                border: '3px solid #fff',
              }}>
                {getInitials(u.name)}
              </div>
              {/* User Info */}
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 22, color: '#2e1065', marginBottom: 4 }}>{u.name}</div>
                <div style={{ color: '#00e0d3', fontWeight: 500, fontSize: 16, marginBottom: 6 }}>{u.email}</div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '4px 16px',
                    borderRadius: 16,
                    background: roleColors[u.role] || '#6366f1',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 14,
                    marginBottom: 6,
                  }}
                >
                  {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                </span>
                <div style={{ color: '#636e72', fontSize: 13, marginTop: 2 }}>
                  Created: {u.createdAt ? new Date(u.createdAt).toLocaleString() : '-'}<br />
                  Updated: {u.updatedAt ? new Date(u.updatedAt).toLocaleString() : '-'}
                </div>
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

export default UsersPage;
