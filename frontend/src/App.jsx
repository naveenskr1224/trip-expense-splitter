// Trip Splitter UI
import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://fluffy-enigma-5g9jgpqr9j5934pq9-8080.app.github.dev'

export default function App() {
  const [trips, setTrips] = useState([])
  const [tripId, setTripId] = useState(null)
  const [tripName, setTripName] = useState('')
  const [members, setMembers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [balances, setBalances] = useState(null)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState('')

  const loadTrips = async () => {
    const t = await axios.get(`${API}/api/trips`)
    setTrips(t.data)
    if (!tripId && t.data.length) setTripId(t.data[0].id)
  }

  const loadTrip = async (id) => {
    const m = await axios.get(`${API}/api/trips/${id}/members`)
    setMembers(m.data)
    const e = await axios.get(`${API}/api/expenses?tripId=${id}`)
    setExpenses(e.data)
    const b = await axios.get(`${API}/api/balances?tripId=${id}`)
    setBalances(b.data)
  }

  useEffect(() => { loadTrips() }, [])
  useEffect(() => { if (tripId) loadTrip(tripId) }, [tripId])

  const addTrip = async () => {
    if (!tripName) return
    const r = await axios.post(`${API}/api/trips`, { name: tripName })
    setTripName('')
    await loadTrips()
    setTripId(r.data.id)
  }

  const addUser = async () => {
    if (!name || !tripId) return
    const u = await axios.post(`${API}/api/users`, {
      name, email: name + Date.now() + '@test.com'
    })
    await axios.post(`${API}/api/trips/${tripId}/members?userId=${u.data.id}`)
    setName('')
    loadTrip(tripId)
  }

  const addExpense = async () => {
    if (!desc || !amount || !paidBy || !tripId) return
    await axios.post(`${API}/api/expenses`, {
      tripId, paidBy: Number(paidBy), description: desc, amount: Number(amount)
    })
    setDesc(''); setAmount('')
    loadTrip(tripId)
  }

  return (
    <div className="container py-3">
      <h3>Trip Splitter 💸</h3>

      <div className="card p-3 mb-3">
        <h6>Trip select pannu</h6>
        <select className="form-select mb-2" value={tripId || ''} onChange={e => setTripId(Number(e.target.value))}>
          {trips.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
        <div className="input-group">
          <input className="form-control" placeholder="Pudhu trip peru" value={tripName} onChange={e => setTripName(e.target.value)} />
          <button className="btn btn-dark" onClick={addTrip}>Create</button>
        </div>
      </div>

      <div className="card p-3 mb-3">
        <h6>Friend add pannu</h6>
        <div className="input-group">
          <input className="form-control" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <button className="btn btn-primary" onClick={addUser}>Add</button>
        </div>
        <small className="text-muted mt-2">Members: {members.map(m => m.name).join(', ') || 'yaarum illa'}</small>
      </div>

      <div className="card p-3 mb-3">
        <h6>Expense add pannu</h6>
        <select className="form-select mb-2" value={paidBy} onChange={e => setPaidBy(e.target.value)}>
          <option value="">Yaar pay pannanga?</option>
          {members.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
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
