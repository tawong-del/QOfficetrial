import React, { useState } from 'react';
import './TransferFundsPage.css';

// Mock balance values - replace with API (e.g. useEffect + fetch) later
const INITIAL_AVAILABLE_BALANCE = 12500.75;
const INITIAL_PENDING_BALANCE = 0;

function TransferFundsPage() {
  const [availableBalance, setAvailableBalance] = useState(INITIAL_AVAILABLE_BALANCE);
  const [pendingBalance, setPendingBalance] = useState(INITIAL_PENDING_BALANCE);
  const [amount, setAmount] = useState('');
  const [fromAccount, setFromAccount] = useState('Main Account');
  const [toAccount, setToAccount] = useState('');

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  const handleTransfer = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!Number.isNaN(num) && num > 0 && num <= availableBalance) {
      setAvailableBalance((prev) => prev - num);
      setPendingBalance((prev) => prev + num);
      setAmount('');
    }
  };

  return (
    <main className="TransferFundsPage">
      <header className="TransferFundsPage-header">
        <h1>Transfer funds</h1>
        <p className="TransferFundsPage-subtitle">Qmobile</p>
      </header>

      <section className="TransferFundsPage-balances" aria-label="Account balances">
        <div className="TransferFundsPage-balance-card">
          <span className="TransferFundsPage-balance-label">Available balance</span>
          <span className="TransferFundsPage-balance-value" data-balance="available">
            {formatCurrency(availableBalance)}
          </span>
        </div>
        <div className="TransferFundsPage-balance-card">
          <span className="TransferFundsPage-balance-label">Pending</span>
          <span className="TransferFundsPage-balance-value" data-balance="pending">
            {formatCurrency(pendingBalance)}
          </span>
        </div>
      </section>

      <section className="TransferFundsPage-form-section">
        <form className="TransferFundsPage-form" onSubmit={handleTransfer}>
          <div className="TransferFundsPage-field">
            <label htmlFor="from-account">From account</label>
            <input
              id="from-account"
              type="text"
              value={fromAccount}
              onChange={(e) => setFromAccount(e.target.value)}
              placeholder="From account"
              aria-label="From account"
            />
          </div>
          <div className="TransferFundsPage-field">
            <label htmlFor="to-account">To account</label>
            <input
              id="to-account"
              type="text"
              value={toAccount}
              onChange={(e) => setToAccount(e.target.value)}
              placeholder="To account or recipient"
              aria-label="To account"
            />
          </div>
          <div className="TransferFundsPage-field">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              aria-label="Transfer amount"
            />
          </div>
          <button type="submit" className="TransferFundsPage-submit">
            Transfer
          </button>
        </form>
      </section>
    </main>
  );
}

export default TransferFundsPage;
