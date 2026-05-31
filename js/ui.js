/**
 * UI Module - DOM manipulation and event handling
 */

const UI = (() => {
  /**
   * Render category options
   */
  const renderCategoryOptions = (type) => {
    const select = document.getElementById('transactionCategory');
    const categories = Utils.CATEGORIES[type] || [];
    
    select.innerHTML = '<option value="">Selecciona una categoría</option>';
    
    categories.forEach(cat => {
      const option = document.createElement('option');
      option.value = cat.id;
      option.textContent = `${cat.icon} ${cat.label}`;
      select.appendChild(option);
    });
  };

  /**
   * Update dashboard summary cards
   */
  const updateSummaryCards = (data) => {
    document.getElementById('totalIncomeValue').textContent = Utils.formatCurrency(data.totalIncome);
    document.getElementById('totalExpenseValue').textContent = Utils.formatCurrency(data.totalExpense);
    document.getElementById('totalInvestmentValue').textContent = Utils.formatCurrency(data.totalInvestment);
    document.getElementById('availableCashValue').textContent = Utils.formatCurrency(data.availableCash);
  };

  /**
   * Update KPI values
   */
  const updateKPIs = (data) => {
    const savingsRate = data.totalIncome > 0 ? ((data.totalInvestment / data.totalIncome) * 100).toFixed(1) : 0;
    document.getElementById('savingsRateValue').textContent = `${savingsRate}%`;
    document.getElementById('savingsRateBar').style.width = `${Math.min(savingsRate, 100)}%`;
  };

  /**
   * Render transactions list
   */
  const renderTransactionsList = (transactions) => {
    const container = document.getElementById('transactionsList');
    
    if (transactions.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>📭 Sin movimientos registrados</p></div>';
      return;
    }

    const grouped = {};
    transactions.forEach(t => {
      if (!grouped[t.date]) grouped[t.date] = [];
      grouped[t.date].push(t);
    });

    let html = '';
    Object.keys(grouped)
      .sort((a, b) => new Date(b) - new Date(a))
      .forEach(date => {
        html += `<div class="transaction-group">
          <div class="transaction-date">${Utils.formatDate(date)}</div>`;
        
        grouped[date].forEach(t => {
          const icon = Utils.getCategoryIcon(t.type, t.category);
          const label = Utils.getCategoryLabel(t.type, t.category);
          const typeClass = t.type === 'income' ? 'income' : t.type === 'expense' ? 'expense' : 'investment';
          const sign = t.type === 'income' ? '+' : '-';
          
          html += `
            <div class="transaction-item transaction-${typeClass}">
              <div class="transaction-info">
                <div class="transaction-header">
                  <span class="transaction-category">${icon} ${label}</span>
                  <button class="btn-delete" data-id="${t.id}" title="Eliminar">
                    <span class="icon">🗑️</span>
                  </button>
                </div>
                ${t.description ? `<div class="transaction-description">${t.description}</div>` : ''}
              </div>
              <div class="transaction-amount">${sign}${Utils.formatCurrency(t.amount)}</div>
            </div>
          `;
        });
        
        html += '</div>';
      });

    container.innerHTML = html;

    // Attach delete handlers
    container.querySelectorAll('.btn-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = parseInt(btn.dataset.id);
        App.deleteTransaction(id);
      });
    });
  };

  /**
   * Set active transaction type
   */
  const setActiveType = (type) => {
    document.querySelectorAll('.btn-type').forEach(btn => {
      btn.classList.remove('active');
    });
    document.querySelector(`[data-type="${type}"]`).classList.add('active');
    document.getElementById('transactionType').value = type;
    renderCategoryOptions(type);
  };

  /**
   * Reset form
   */
  const resetForm = () => {
    document.getElementById('transactionForm').reset();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('transactionDate').value = today;
    setActiveType('income');
  };

  /**
   * Show/hide date range inputs
   */
  const toggleDateRangeInputs = (show) => {
    const container = document.getElementById('dateRangeContainer');
    container.style.display = show ? 'flex' : 'none';
  };

  /**
   * Show modal
   */
  const showModal = (title, callback) => {
    const modal = document.getElementById('customCategoryModal');
    const input = document.getElementById('customCategoryInput');
    const saveBtn = document.getElementById('modalSaveBtn');
    const cancelBtn = document.getElementById('modalCancelBtn');
    const closeBtn = modal.querySelector('.modal-close');

    modal.style.display = 'block';
    input.value = '';
    input.focus();

    const handleSave = () => {
      if (input.value.trim()) {
        callback(input.value.trim());
        modal.style.display = 'none';
      }
    };

    const handleCancel = () => {
      modal.style.display = 'none';
    };

    saveBtn.onclick = handleSave;
    cancelBtn.onclick = handleCancel;
    closeBtn.onclick = handleCancel;
    input.onkeypress = (e) => e.key === 'Enter' && handleSave();
  };

  /**
   * Setup navigation
   */
  const setupNavigation = () => {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = ['dashboard', 'formSection', 'transactionsSection'];

    navItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        navItems.forEach(ni => ni.classList.remove('active'));
        item.classList.add('active');
        
        document.querySelectorAll('.section').forEach(sec => {
          sec.style.display = 'none';
        });
        document.getElementById(sections[index]).style.display = 'block';
      });
    });

    // Show dashboard by default
    document.getElementById('dashboard').style.display = 'block';
  };

  return {
    renderCategoryOptions,
    updateSummaryCards,
    updateKPIs,
    renderTransactionsList,
    setActiveType,
    resetForm,
    toggleDateRangeInputs,
    showModal,
    setupNavigation
  };
})();
