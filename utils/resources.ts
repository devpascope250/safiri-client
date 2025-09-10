export const formatCurrency = (amount: number | undefined, currency: string = 'RWF') => {
  if (amount === undefined) return '-';
  
  // Add validation for currency parameter
  const validCurrency = currency || 'RWF';
  
  return new Intl.NumberFormat('en-RW', {
    style: 'currency',
    currency: validCurrency,
    minimumFractionDigits: 0
  }).format(amount);
};

  export const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };