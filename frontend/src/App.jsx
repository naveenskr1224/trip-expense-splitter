import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://fluffy-enigma-5g9jgpqr9j5934pq9-8080.app.github.dev'

export default function App() {
  const [users, setUsers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [balances, setBalances] = useState(null)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState('')
  const tripId = 1

  const load = async () => {
    const u = await axios.get(`${API}/api/trips/1/members`)
    setUsers(u.data)
    const e = await axios.get(`${API}/api/expenses?tripId=${tripId}`)
    setExpenses(e.data)
    const b = await axios.get(`${API}/api/balances?tripId=${tripId}`)
    setBalances(b.data)
  }

  useEffect(() => { load() }, [])

  const addUser = async () => {
    if (!name) return
    await axios.post(`${API}/api/users`, { name, email: name + '@test.com' })
    setName(''); load()
  }

  const addExpense = async () => {
    if (!desc || !amount || !paidBy) return
    await axios.post(`${API}/api/expenses`, {
      tripId, paidBy: Number(paidBy), description: desc, amount: Number(amount)
    })
    setDesc(''); setAmount(''); load()
  }

  return (
    <div className="container py-3">
      <h3>Trip Splitter 💸</h3>

      <div className="card p-3 mb-3">
        <h6>Friend add pannu</h6>
        <div className="input-group">
          <input className="form-control" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <button className="btn btn-primary" onClick={addUser}>Add</button>
        </div>
      </div>

      <div className="card p-3 mb-3">
        <h6>Expense add pannu</h6>
        <select className="form-select mb-2" value={paidBy} onChange={e => setPaidBy(e.target.value)}>
          <option value="">Yaar pay pannanga?</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>
        <input className="form-control mb-2" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
        <input className="form-control mb-2" type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <button className="btn btn-success" onClick={addExpense}>Add Expense</button>
      </div>

      <div className="card p-3 mb-3">
        <h6>Expenses</h6>
        <ul className="list-group">
          {expenses.map(e => (
            <li key={e.id} className="list-group-item d-flex justify-content-between">
              <span>{e.description}</span><b>₹{e.amount}</b>
            </li>
          ))}
        </ul>
      </div>

      {balances && (
        <div className="card p-3">
          <h6>Balances (Total ₹{balances.total})</h6>
          <ul className="list-group">
            {balances.balances.map(b => (
              <li key={b.user} className="list-group-item d-flex justify-content-between">
                <span>{b.user}</span>
                <b className={b.balance >= 0 ? 'text-success' : 'text-danger'}>
                  {b.balance >= 0 ? 'Varanum ₹' + b.balance : 'Tharanum ₹' + Math.abs(b.balance)}
                </b>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
