/**
 * Charts Module - Chart.js integration
 */

const Charts = (() => {
  let expenseChart = null;
  let cashFlowChart = null;

  /**
   * Initialize charts
   */
  const init = () => {
    const expenseCanvas = document.getElementById('expenseChart');
    const cashFlowCanvas = document.getElementById('cashFlowChart');

    if (expenseCanvas) {
      expenseChart = new Chart(expenseCanvas, {
        type: 'doughnut',
        data: {
          labels: [],
          datasets: [
            {
              data: [],
              backgroundColor: [
                '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
              ],
              borderWidth: 2,
              borderColor: '#ffffff'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                usePointStyle: true,
                padding: 15,
                font: {
                  size: 12,
                  family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                }
              }
            },
            tooltip: {
              callbacks: {
                label: (context) => {
                  const label = context.label || '';
                  const value = Utils.formatCurrency(context.parsed);
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const percentage = ((context.parsed / total) * 100).toFixed(1);
                  return `${label}: ${value} (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    }

    if (cashFlowCanvas) {
      cashFlowChart = new Chart(cashFlowCanvas, {
        type: 'line',
        data: {
          labels: [],
          datasets: [
            {
              label: 'Efectivo Disponible',
              data: [],
              borderColor: '#2563eb',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              borderWidth: 3,
              fill: true,
              tension: 0.4,
              pointRadius: 5,
              pointBackgroundColor: '#2563eb',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 2
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: true,
              labels: {
                usePointStyle: true,
                padding: 15,
                font: {
                  size: 12,
                  family: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
                }
              }
            },
            tooltip: {
              mode: 'index',
              intersect: false,
              callbacks: {
                label: (context) => {
                  return `${context.dataset.label}: ${Utils.formatCurrency(context.parsed.y)}`;
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: false,
              ticks: {
                callback: (value) => Utils.formatCurrency(value)
              },
              grid: {
                color: 'rgba(0, 0, 0, 0.05)'
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }
      });
    }
  };

  /**
   * Update expense distribution chart
   */
  const updateExpenseChart = (transactions) => {
    if (!expenseChart) return;

    const expensesByCategory = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
      });

    const labels = Object.keys(expensesByCategory).map(cat => Utils.getCategoryLabel('expense', cat));
    const data = Object.values(expensesByCategory);

    expenseChart.data.labels = labels;
    expenseChart.data.datasets[0].data = data;
    expenseChart.update();
  };

  /**
   * Update cash flow chart
   */
  const updateCashFlowChart = (transactions) => {
    if (!cashFlowChart) return;

    // Group transactions by date and calculate cumulative balance
    const dailyData = {};
    let runningBalance = 0;

    transactions
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .forEach(t => {
        if (!dailyData[t.date]) {
          dailyData[t.date] = 0;
        }
        const amount = t.type === 'income' ? t.amount : -t.amount;
        runningBalance += amount;
        dailyData[t.date] = runningBalance;
      });

    const labels = Object.keys(dailyData).map(date => Utils.formatDateShort(date));
    const data = Object.values(dailyData);

    cashFlowChart.data.labels = labels;
    cashFlowChart.data.datasets[0].data = data;
    cashFlowChart.update();
  };

  return {
    init,
    updateExpenseChart,
    updateCashFlowChart
  };
})();
