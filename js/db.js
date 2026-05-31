/**
 * Database Module - IndexedDB management for transactions
 * Handles local storage of all financial data
 */

const DB = (() => {
  const DB_NAME = 'FinanzasPersonales';
  const DB_VERSION = 1;
  const STORE_NAME = 'transactions';
  const SETTINGS_STORE = 'settings';
  let db = null;

  /**
   * Initialize the database
   */
  const init = () => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        db = request.result;
        resolve(db);
      };

      request.onupgradeneeded = (event) => {
        const database = event.target.result;

        // Create transactions store
        if (!database.objectStoreNames.contains(STORE_NAME)) {
          const store = database.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
          store.createIndex('date', 'date', { unique: false });
          store.createIndex('type', 'type', { unique: false });
          store.createIndex('category', 'category', { unique: false });
        }

        // Create settings store
        if (!database.objectStoreNames.contains(SETTINGS_STORE)) {
          database.createObjectStore(SETTINGS_STORE, { keyPath: 'key' });
        }
      };
    });
  };

  /**
   * Add a new transaction
   */
  const addTransaction = (transaction) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readwrite');
      const store = txn.objectStore(STORE_NAME);
      const request = store.add({
        ...transaction,
        createdAt: new Date().toISOString()
      });

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  };

  /**
   * Get all transactions
   */
  const getAllTransactions = () => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readonly');
      const store = txn.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  };

  /**
   * Get transactions by date range
   */
  const getTransactionsByDateRange = (startDate, endDate) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readonly');
      const store = txn.objectStore(STORE_NAME);
      const index = store.index('date');
      const range = IDBKeyRange.bound(startDate, endDate, false, false);
      const request = index.getAll(range);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  };

  /**
   * Get transactions by type
   */
  const getTransactionsByType = (type) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readonly');
      const store = txn.objectStore(STORE_NAME);
      const index = store.index('type');
      const request = index.getAll(type);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  };

  /**
   * Delete a transaction
   */
  const deleteTransaction = (id) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readwrite');
      const store = txn.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  };

  /**
   * Clear all transactions
   */
  const clearAllTransactions = () => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([STORE_NAME], 'readwrite');
      const store = txn.objectStore(STORE_NAME);
      const request = store.clear();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  };

  /**
   * Save settings
   */
  const saveSetting = (key, value) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([SETTINGS_STORE], 'readwrite');
      const store = txn.objectStore(SETTINGS_STORE);
      const request = store.put({ key, value });

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  };

  /**
   * Get setting
   */
  const getSetting = (key) => {
    return new Promise((resolve, reject) => {
      const txn = db.transaction([SETTINGS_STORE], 'readonly');
      const store = txn.objectStore(SETTINGS_STORE);
      const request = store.get(key);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result ? request.result.value : null);
    });
  };

  /**
   * Export data as JSON
   */
  const exportData = async () => {
    const transactions = await getAllTransactions();
    return {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      transactions
    };
  };

  /**
   * Import data from JSON
   */
  const importData = async (data) => {
    await clearAllTransactions();
    for (const transaction of data.transactions) {
      await addTransaction(transaction);
    }
  };

  return {
    init,
    addTransaction,
    getAllTransactions,
    getTransactionsByDateRange,
    getTransactionsByType,
    deleteTransaction,
    clearAllTransactions,
    saveSetting,
    getSetting,
    exportData,
    importData
  };
})();
