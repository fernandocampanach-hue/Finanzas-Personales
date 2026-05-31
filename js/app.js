/**
 * Main Application Module
 */

const App = (() => {
  let currentFilter = 'current-month';
  let allTransactions = [];

  /**
   * Initialize the application
   */
  const init = async () => {
    try {
      // Initialize database
      await DB.init();
      console.log('Database initialized');

      // Initialize charts
      Charts.init();
      console.log('Charts initialized');

      // Setup UI
      UI.setupNavigation();
      UI.resetForm();
      setupEventListeners();

      // Load initial data
      await refresh();

      console.log('App initialized successfully');
    } catch (error) {
      console.error('Failed to initialize app:', error);
      Utils.showToast('Error al inicializar la aplicación', 'error');
    }
  };

  /**
   * Setup event listeners
   */
  const setupEventListeners = () => {
    // Form submission
    document.getElementById('transactionForm').addEventListener('submit', handleFormSubmit);

    // Transaction type buttons
    document.querySelectorAll('.btn-type').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        UI.setActiveType(btn.dataset.type);
      });
    });

    // Period filter
    document.getElementById('periodFilter').addEventListener('change', (e) => {
      currentFilter = e.target.value;
      UI.toggleDateRangeInputs(e.target.value === 'custom');
      if (e.target.value !== 'custom') {
        refresh();
      }
    });

    // Date range inputs
    document.getElementById('startDate').addEventListener('change', refresh);
    document.getElementById('endDate').addEventListener('change', refresh);

    // Export button
    document.getElementById('exportBtn').addEventListener('click', handleExport);

    // Clear all button
    document.getElementById('clearAllBtn').addEventListener('click', handleClearAll);

    // Settings button
    document.getElementById('settingsBtn').addEventListener('click', handleSettings);
  };

  /**
   * Handle form submission
   */
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const type = document.getElementById('transactionType').value;
    const date = document.getElementById('transactionDate').value;
    const category = document.getElementById('transactionCategory').value;
    const amount = parseFloat(document.getElementById('transactionAmount').value);
    const description = document.getElementById('transactionDescription').value;

    if (!type || !date || !category || !amount) {
      Utils.showToast('Por favor completa todos los campos requeridos', 'error');
      return;
    }

    try {
      await DB.addTransaction({
        type,
        date,
        category,
        amount,
        description
      });

      Utils.showToast('✓ Movimiento registrado exitosamente', 'success');
      UI.resetForm();
      await refresh();
    } catch (error) {
      console.error('Error adding transaction:', error);
      Utils.showToast('Error al guardar el movimiento', 'error');
    }
  };

  /**
   * Delete transaction
   */
  const deleteTransaction = async (id) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este movimiento?')) {
      return;
    }

    try {
      await DB.deleteTransaction(id);
      Utils.showToast('Movimiento eliminado', 'success');
      await refresh();
    } catch (error) {
      console.error('Error deleting transaction:', error);
      Utils.showToast('Error al eliminar el movimiento', 'error');
    }
  };

  /**
   * Handle export
   */
  const handleExport = async () => {
    try {
      const data = await DB.exportData();
      
      // Convert to CSV
      const csv = convertToCSV(data.transactions);
      downloadCSV(csv, 'finanzas-personales.csv');
      
      Utils.showToast('✓ Datos exportados exitosamente', 'success');
    } catch (error) {
      console.error('Error exporting data:', error);
      Utils.showToast('Error al exportar datos', 'error');
    }
  };

  /**
   * Convert transactions to CSV
   */
  const convertToCSV = (transactions) => {
    const headers = ['Fecha', 'Tipo', 'Categoría', 'Monto', 'Descripción'];
    const rows = transactions.map(t => [
      Utils.formatDate(t.date),
      t.type === 'income' ? 'Ingreso' : t.type === 'expense' ? 'Gasto' : 'Inversión',
      Utils.getCategoryLabel(t.type, t.category),
      t.amount,
      t.description || ''
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csv;
  };

  /**
   * Download CSV file
   */
  const downloadCSV = (csv, filename) => {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /**
   * Handle clear all
   */
  const handleClearAll = async () => {
    if (!confirm('⚠️ ¿Estás seguro de que deseas eliminar TODOS los movimientos? Esta acción no se puede deshacer.')) {
      return;
    }

    try {
      await DB.clearAllTransactions();
      Utils.showToast('✓ Todos los movimientos han sido eliminados', 'success');
      await refresh();
    } catch (error) {
      console.error('Error clearing all:', error);
      Utils.showToast('Error al limpiar los datos', 'error');
    }
  };

  /**
   * Handle settings
   */
  const handleSettings = () => {
    Utils.showToast('Configuración - Próximamente', 'info');
  };

  /**
   * Get filtered transactions
   */
  const getFilteredTransactions = async () => {
    try {
      let transactions;

      if (currentFilter === 'current-month') {
        const range = Utils.getCurrentMonthRange();
        transactions = await DB.getTransactionsByDateRange(range.startDate, range.endDate);
      } else if (currentFilter === 'previous-month') {
        const range = Utils.getPreviousMonthRange();
        transactions = await DB.getTransactionsByDateRange(range.startDate, range.endDate);
      } else if (currentFilter === 'custom') {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        if (startDate && endDate) {
          transactions = await DB.getTransactionsByDateRange(startDate, endDate);
        } else {
          transactions = await DB.getAllTransactions();
        }
      } else {
        transactions = await DB.getAllTransactions();
      }

      return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    } catch (error) {
      console.error('Error getting filtered transactions:', error);
      return [];
    }
  };

  /**
   * Calculate financial metrics
   */
  const calculateMetrics = (transactions) => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalInvestment = transactions
      .filter(t => t.type === 'investment')
      .reduce((sum, t) => sum + t.amount, 0);

    const availableCash = totalIncome - totalExpense - totalInvestment;

    return {
      totalIncome,
      totalExpense,
      totalInvestment,
      availableCash
    };
  };

  /**
   * Refresh dashboard
   */
  const refresh = async () => {
    try {
      allTransactions = await getFilteredTransactions();
      const metrics = calculateMetrics(allTransactions);

      // Update UI
      UI.updateSummaryCards(metrics);
      UI.updateKPIs(metrics);
      UI.renderTransactionsList(allTransactions);
      Charts.updateExpenseChart(allTransactions);
      Charts.updateCashFlowChart(allTransactions);
    } catch (error) {
      console.error('Error refreshing dashboard:', error);
    }
  };

  // Initialize app on DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    deleteTransaction,
    refresh
  };
})();
