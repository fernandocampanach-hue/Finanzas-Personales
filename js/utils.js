/**
 * Utility Functions
 */

const CATEGORIES = {
  income: [
    { id: 'employment', label: 'Relación de dependencia', icon: '💼' },
    { id: 'interest', label: 'Intereses ganados', icon: '📈' },
    { id: 'other-income', label: 'Otros ingresos', icon: '🎁' },
    { id: 'custom1', label: 'Personalizada 1', icon: '✨', editable: true },
    { id: 'custom2', label: 'Personalizada 2', icon: '✨', editable: true }
  ],
  expense: [
    { id: 'food', label: 'Alimentación', icon: '🍔' },
    { id: 'health', label: 'Salud', icon: '🏥' },
    { id: 'education', label: 'Educación', icon: '📚' },
    { id: 'clothing', label: 'Vestimenta', icon: '👕' },
    { id: 'culture', label: 'Cultura', icon: '🎭' },
    { id: 'travel', label: 'Viajes', icon: '✈️' },
    { id: 'rent', label: 'Arriendo', icon: '🏠' },
    { id: 'custom1', label: 'Personalizada 1', icon: '✨', editable: true },
    { id: 'custom2', label: 'Personalizada 2', icon: '✨', editable: true }
  ],
  investment: [
    { id: 'contributions', label: 'Aportes a Inversiones', icon: '💎' },
    { id: 'custom1', label: 'Personalizada 1', icon: '✨', editable: true }
  ]
};

const Utils = (() => {
  /**
   * Format currency
   */
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  /**
   * Format date
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };

  /**
   * Format short date
   */
  const formatDateShort = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  };

  /**
   * Get current month date range
   */
  const getCurrentMonthRange = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return {
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    };
  };

  /**
   * Get previous month date range
   */
  const getPreviousMonthRange = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0);
    return {
      startDate: start.toISOString().split('T')[0],
      endDate: end.toISOString().split('T')[0]
    };
  };

  /**
   * Get category label
   */
  const getCategoryLabel = (type, categoryId) => {
    const categories = CATEGORIES[type] || [];
    const category = categories.find(c => c.id === categoryId);
    return category ? category.label : categoryId;
  };

  /**
   * Get category icon
   */
  const getCategoryIcon = (type, categoryId) => {
    const categories = CATEGORIES[type] || [];
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : '📌';
  };

  /**
   * Show toast notification
   */
  const showToast = (message, type = 'info', duration = 3000) => {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast toast-${type}`;
    toast.style.display = 'block';
    
    setTimeout(() => {
      toast.style.display = 'none';
    }, duration);
  };

  /**
   * Copy to clipboard
   */
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copiado al portapapeles', 'success');
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      showToast('Error al copiar', 'error');
      return false;
    }
  };

  /**
   * Generate share link
   */
  const generateShareLink = (data) => {
    const encoded = btoa(JSON.stringify(data));
    return `${window.location.origin}${window.location.pathname}?share=${encoded}`;
  };

  /**
   * Parse query parameters
   */
  const getQueryParam = (param) => {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
  };

  return {
    formatCurrency,
    formatDate,
    formatDateShort,
    getCurrentMonthRange,
    getPreviousMonthRange,
    getCategoryLabel,
    getCategoryIcon,
    showToast,
    copyToClipboard,
    generateShareLink,
    getQueryParam,
    CATEGORIES
  };
})();
