import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { switchRole } from '../redux/actions/authActions';
import './HomePage.css'; // Reuse common styling or inline it nicely

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  const handleRoleSwitch = (roleId) => {
    dispatch(switchRole(roleId));
  };

  if (!user) {
    return (
      <div style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Loading Profile...</h2>
      </div>
    );
  }

  // Map role code to nice readable name if not present
  const getRoleBadgeColor = (code) => {
    switch (code?.toUpperCase()) {
      case 'ADM': return '#ef4444'; // Red
      case 'RM': return '#f59e0b'; // Amber
      case 'EMP': return '#10b981'; // Emerald
      default: return '#6366f1'; // Indigo
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
      {/* Welcome header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#111827', margin: '0 0 8px' }}>
          Welcome Back, {user.name}!
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1rem', margin: 0 }}>
          Manage your learning, dashboard operations, and switch between your assigned portal roles.
        </p>
      </div>

      {error && (
        <div style={{
          padding: '12px 16px', marginBottom: '24px', borderRadius: '8px',
          background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626',
          fontSize: '0.9rem'
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '30px' }}>
        
        {/* Profile Card */}
        <div style={{
          background: '#fff', borderRadius: '16px', padding: '30px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%', background: '#f3e8ff',
              color: '#7c3aed', fontSize: '2rem', display: 'flex', alignItems: 'center',
              justifyContent: 'center', margin: '0 auto 16px', fontWeight: 'bold'
            }}>
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1f2937', margin: '0 0 4px' }}>
              {user.name}
            </h3>
            <span style={{
              display: 'inline-block', padding: '4px 10px', borderRadius: '20px',
              fontSize: '0.75rem', fontWeight: 600, color: '#fff',
              background: getRoleBadgeColor(user.defaultRole)
            }}>
              Active Role: {user.defaultRole}
            </span>
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ color: '#6b7280', fontWeight: 500 }}>Employee ID</span>
              <span style={{ color: '#1f2937', fontWeight: 600 }}>{user.empId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
              <span style={{ color: '#6b7280', fontWeight: 500 }}>First Login</span>
              <span style={{ color: '#1f2937', fontWeight: 600 }}>{user.isFirstLogin ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>

        {/* Roles & Switcher Card */}
        <div style={{
          background: '#fff', borderRadius: '16px', padding: '30px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #f1f5f9',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
        }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1f2937', margin: '0 0 8px' }}>
              Assigned Portal Roles
            </h3>
            <p style={{ color: '#6b7280', fontSize: '0.875rem', margin: '0 0 24px' }}>
              Switching your role changes your portal access and permission scope dynamically.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {user.roles && user.roles.map((r) => {
                const isActive = user.defaultRole === r.roleCode;
                return (
                  <div key={r.roleId} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px', borderRadius: '12px', border: isActive ? '2.5px solid #4f46e5' : '1.5px solid #e2e8f0',
                    background: isActive ? 'rgba(79, 70, 229, 0.02)' : '#fff',
                    transition: 'all 0.2s'
                  }}>
                    <div>
                      <h4 style={{ margin: '0 0 2px', fontSize: '0.95rem', fontWeight: 700, color: '#1f2937' }}>
                        {r.roleName}
                      </h4>
                      <code style={{ fontSize: '0.8rem', color: '#64748b' }}>Code: {r.roleCode}</code>
                    </div>

                    {isActive ? (
                      <span style={{
                        color: '#4f46e5', fontWeight: 700, fontSize: '0.875rem',
                        display: 'flex', alignItems: 'center', gap: '6px'
                      }}>
                        ✓ Active
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => handleRoleSwitch(r.roleId)}
                        style={{
                          padding: '8px 16px', borderRadius: '8px', border: 'none',
                          background: '#4f46e5', color: '#fff', fontWeight: 600,
                          fontSize: '0.85rem', cursor: 'pointer', opacity: loading ? 0.6 : 1,
                          transition: 'opacity 0.2s'
                        }}
                      >
                        Switch Role
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '20px', marginTop: '20px', fontSize: '0.8rem', color: '#9ca3af', textAlign: 'center' }}>
            LMS Authorization & Role Switch Pipeline is Secured by JWT.
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
