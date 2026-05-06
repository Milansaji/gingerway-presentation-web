import React from 'react';
import { COLORS } from '../../constants/colors';

const Badge = ({ status }) => {
  const styles = {
    delivered: { bg: COLORS.primaryLight, text: COLORS.primary, label: "Delivered" },
    transit: { bg: COLORS.infoLight, text: COLORS.info, label: "In Transit" },
    pending: { bg: COLORS.accentLight, text: COLORS.accent, label: "Pending" },
    cancelled: { bg: COLORS.errorLight, text: COLORS.error, label: "Cancelled" },
    low: { bg: COLORS.errorLight, text: COLORS.error, label: "Low Stock" },
  };

  const config = styles[status] || styles.pending;

  return (
    <span style={{
      background: config.bg,
      color: config.text,
      padding: "4px 10px",
      borderRadius: 10,
      fontSize: 11,
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: 0.5,
      display: "inline-block"
    }}>
      {config.label}
    </span>
  );
};

export default Badge;
