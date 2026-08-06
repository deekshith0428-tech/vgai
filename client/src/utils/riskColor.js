export const getRiskBadgeColor = (level) => {
  switch (level) {
    case 'Critical':
      return 'Critical';
    case 'High':
      return 'High';
    case 'Medium':
      return 'Medium';
    case 'Low':
    default:
      return 'Low';
  }
};

export const getScoreColorClass = (score) => {
  if (score >= 80) return 'text-success';
  if (score >= 50) return 'text-amber';
  return 'text-danger';
};
