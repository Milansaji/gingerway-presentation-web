import React from 'react';
import { COLORS } from '../../constants/colors';
import Icon from '../common/Icon';

const MobileShell = ({ screen, activeTab, onTabChange, role = 'client' }) => {
  const tabs = role === 'employee' ? [
    { id: 'employeeDash', icon: 'dashboard', label: 'Tasks' },
    { id: 'bills', icon: 'wallet', label: 'Billing' },
    { id: 'profile', icon: 'profile', label: 'Profile' },
  ] : [
    { id: 'home', icon: 'home', label: 'Shop' },
    { id: 'orders', icon: 'orders', label: 'Orders' },
    { id: 'cart', icon: 'cart', label: 'Cart' },
    { id: 'profile', icon: 'profile', label: 'Profile' },
  ];

  return (
    <div style={{
      width: "100%", height: "100%", background: COLORS.white, borderRadius: 34, overflow: "hidden",
      display: "flex", flexDirection: "column",
      position: "relative"
    }}>
      <div style={{ flex: 1, overflowY: "auto", background: COLORS.bgSurface }}>
        {screen}
      </div>

      <div style={{
        height: 64, background: COLORS.white, borderTop: "1px solid rgba(0,0,0,0.05)",
        display: "flex", justifyContent: "space-around", alignItems: "center", padding: "0 10px"
      }}>
        {tabs.map(tab => {
          const active = activeTab === tab.id || (activeTab === 'detail' && tab.id === 'home');
          return (
            <button key={tab.id} onClick={() => onTabChange(tab.id)} style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
              background: "none", border: "none", cursor: "pointer", padding: "8px 12px",
              color: active ? COLORS.primary : COLORS.textMuted,
              transition: "all 0.2s"
            }}>
              <Icon name={tab.icon} size={active ? 22 : 20} color={active ? COLORS.primary : COLORS.textMuted} strokeWidth={active ? 2.5 : 2} />
              <span style={{ fontSize: 9, fontWeight: active ? 700 : 500 }}>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MobileShell;
