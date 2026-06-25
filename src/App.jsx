import { useState } from 'react'
import pricing from './data/pricing.json'
import parcels from './data/parcels.json'
import TrackResult from './components/TrackResult'

export default function App() {
  const [booked, setBooked] = useState(false)
  const [lastQuery, setLastQuery] = useState('')
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [selectedService, setSelectedService] = useState('')
  const [weight, setWeight] = useState('')
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const cities = ['Johannesburg', 'Cape Town', 'Durban', 'Pretoria', 'Gqeberha', 'East London', 'Bloemfontein']
  const getEstimatedDate = () => {
  if (!quoteService || !fromCity || !toCity) return null
  const today = new Date()
  const daysToAdd = quoteService.days === 'today' ? 0 : quoteService.days === 'next day' ? 1 : 3
  today.setDate(today.getDate() + daysToAdd)
  return today.toDateString()
}

  const quoteService = pricing.services.find((s) => s.id === selectedService)
  const quotePrice = quoteService && weight > 0
  ? quoteService.base + quoteService.perKg * parseFloat(weight)
  : null

  const track = (e) => {
    e.preventDefault()
    const code = query.trim().toUpperCase()
    const found = parcels[code]
    setResult(found || null)
    setNotFound(!found)
    if (found) setLastQuery(code)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Phakisa Couriers" className="h-10 w-10" />
          <div>
            <h1 className="text-xl font-extrabold text-brand-dark">Phakisa Couriers</h1>
            <p className="text-xs text-gray-500">Phakisa means hurry &middot; Nationwide delivery</p>
          </div>
        </div>
        <a href="#quote" className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
          Get a quote
        </a>
      </header>

      <section className="bg-brand-dark px-6 py-16 text-center text-white">
        <h2 className="mx-auto max-w-2xl text-4xl font-extrabold">Track your parcel.</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">
          Enter your tracking number below. Try <code className="rounded bg-white/15 px-1">PHK1042AB</code>,
          <code className="ml-1 rounded bg-white/15 px-1">PHK2298CD</code> or
          <code className="ml-1 rounded bg-white/15 px-1">PHK3781EF</code>.
        </p>

        <form onSubmit={track} className="mx-auto mt-6 flex max-w-md gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. PHK1042AB"
            className="flex-1 rounded-lg px-4 py-3 text-gray-800 outline-none"
          />
          <button className="rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:opacity-90">
            Track
          </button>
        </form>
      </section>

      <main className="mx-auto max-w-2xl px-6 py-12">
        {lastQuery && (
        <div className="mb-4 flex items-center gap-3">
          <p className="text-sm text-gray-500">Last searched:</p>
          <button
            onClick={() => {
              setQuery(lastQuery)
              const found = parcels[lastQuery]
              setResult(found || null)
              setNotFound(!found)
            }}
            className="rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-600 hover:bg-orange-200 transition"
          >
            {lastQuery}
          </button>
        </div>
      )}
        {result && <TrackResult parcel={result} />}
        {notFound && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-center text-red-600">
            No parcel found for that tracking number. Please check and try again.
          </p>
        )}

        {/* TODO (task 4): build the quote calculator section below.
            Use src/data/pricing.json. Let the user pick a service and enter a weight (kg),
            then show: price = base + perKg * weight. Show it in Rands. */}
        <section id="quote" className="mt-12 rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
  <h2 className="text-2xl font-extrabold text-brand-dark mb-2">Get a Quote</h2>
  <p className="text-sm text-gray-500 mb-6">Pick a service and enter your parcel weight to see the price.</p>

    <div className="flex flex-col gap-4">
      {/* Service Picker */}
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">Select a Service</label>
      <select
        value={selectedService}
        onChange={(e) => setSelectedService(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-brand"
      >
        <option value="">-- Choose a service --</option>
        {pricing.services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} ({s.days})
          </option>
        ))}
      </select>
    </div>
      </div>
    {/* City Dropdowns */}
    <div className="flex gap-4">
      <div className="flex-1">
        <label className="block text-sm font-semibold text-gray-700 mb-1">From</label>
        <select
          value={fromCity}
          onChange={(e) => setFromCity(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-brand"
        >
          <option value="">-- Select city --</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label className="block text-sm font-semibold text-gray-700 mb-1">To</label>
        <select
          value={toCity}
          onChange={(e) => setToCity(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-brand"
        >
          <option value="">-- Select city --</option>
          {cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>
    </div>

    {/* Weight Input */}
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">Parcel Weight (kg)</label>
      <input
        type="number"
        min="0"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        placeholder="e.g. 2.5"
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-brand"
      />
    </div>

    {/* Price Result */}
    {quotePrice && (
  <div className="rounded-xl bg-orange-50 border border-orange-200 p-6 text-center">
    <p className="text-sm text-gray-500">{quoteService.name} &middot; Delivery: {quoteService.days}</p>
    <p className="text-4xl font-extrabold text-orange-600 mt-2">R {quotePrice.toFixed(2)}</p>
    <p className="text-xs text-gray-400 mt-1">Based on {weight}kg parcel</p>
    {getEstimatedDate() && (
      <p className="text-sm text-orange-500 font-semibold mt-2">
        Estimated Delivery: {getEstimatedDate()}
      </p>
    )}

    {!booked ? (
      <button
        onClick={() => setBooked(true)}
        className="mt-4 rounded-lg bg-orange-500 px-6 py-3 text-white font-semibold hover:bg-orange-600 transition"
      >
         Book this Delivery
      </button>
    ) : (
      <div className="mt-4 rounded-lg bg-green-50 border border-green-200 p-4">
        <p className="text-green-600 font-bold text-lg">✅ Booking Confirmed!</p>
        <p className="text-sm text-gray-500 mt-1">
          Your {quoteService.name} delivery has been booked for R {quotePrice.toFixed(2)}.
        </p>
        {fromCity && toCity && (
          <p className="text-sm text-gray-500 mt-1">
            {fromCity} → {toCity}
          </p>
        )}
        <p className="text-sm text-gray-500 mt-1">
          We'll be in touch shortly. 🚚
        </p>
        <button
          onClick={() => setBooked(false)}
          className="mt-3 text-xs text-orange-500 underline hover:text-orange-600"
        >
          Make another booking
        </button>
      </div>
    )}
  </div>
)}

</section>
      </main>

      <footer className="bg-brand-dark px-6 py-8 text-center text-sm text-white/80">
        <p>Phakisa Couriers &middot; Unit 14, Spartan Industrial Park, Kempton Park, 1619</p>
        <p>0860 742 547 &middot; help@phakisacouriers.co.za &middot; Depots in JHB, CPT, DBN & PE</p>
      </footer>
    
    </div>
  )
}
