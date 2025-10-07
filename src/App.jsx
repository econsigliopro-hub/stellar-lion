import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function App() {
  const [prices, setPrices] = useState({})
  const [balance, setBalance] = useState(1000)
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchPrices = async () => {
    try {
      const res = await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=solana,bitcoin,ethereum&vs_currencies=usd')
      setPrices(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleBuy = (crypto) => {
    const price = prices[crypto]?.usd || 0
    if (price > 0 && balance >= price) {
      setBalance(b => b - price)
      setTransactions(t => [...t, { type: 'Achat', crypto, amount: 1, price, date: new Date().toLocaleString() }])
    }
  }

  const handleSell = (crypto) => {
    const price = prices[crypto]?.usd || 0
    if (price > 0) {
      setBalance(b => b + price)
      setTransactions(t => [...t, { type: 'Vente', crypto, amount: 1, price, date: new Date().toLocaleString() }])
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <img src="/src/assets/lion_logo.svg" alt="Lion Capital" width="80" />
      <h1>Crypto Portfolio - Lion Capital</h1>
      <h2>Solde : ${balance.toFixed(2)}</h2>
      <h3>Cours en temps réel</h3>
      <ul>
        {Object.entries(prices).map(([k, v]) => (
          <li key={k}>{k.toUpperCase()} : ${v.usd}</li>
        ))}
      </ul>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={() => handleBuy('solana')}>Acheter Solana</button>
        <button onClick={() => handleSell('solana')}>Vendre Solana</button>
      </div>
      <h3>Historique des transactions</h3>
      <ul>
        {transactions.map((t, i) => (
          <li key={i}>
            {t.date} - {t.type} {t.crypto} à ${t.price}
          </li>
        ))}
      </ul>
    </div>
  )
}
