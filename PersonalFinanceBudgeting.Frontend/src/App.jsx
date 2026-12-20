import { useEffect, useState } from "react";
import { API_URL } from "./config";
import AccountCard from "./components/AccountCard";
import "./App.css";

function App() {
  const [accounts, setAccounts] = useState([]);

  async function loadAccounts() {
    try {
      const response = await fetch(`${API_URL}/api/Account`);
      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }
      const data = await response.json();
      // The API returns a plain array of accounts
      setAccounts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAccounts();
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Personal Finance</h1>
        <p>Manage your accounts and track your finances.</p>
      </header>

      <main>
        <section>
          <h2>My Accounts</h2>

          <div className="accounts">
            {accounts.map((account) => (
              <AccountCard
                key={account.accountID}
                account={account}
                accounts={accounts}
                onAccountUpdated={loadAccounts}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;