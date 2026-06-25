const colour = {
  'Delivered': 'bg-green-100 text-green-700',
  'Out for delivery': 'bg-amber-100 text-amber-700',
  'In transit': 'bg-blue-100 text-blue-700',
}

const statusIcon = {
  'Delivered': '✅',
  'Out for delivery': '🚚',
  'In transit': '📦',
  'Parcel collected': '📬',
  'Departed sorting facility': '🏭',
  'Arrived at destination hub': '🏢',
}

export default function TrackResult({ parcel }) {
  const lastIndex = parcel.history.length - 1

  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 text-left shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-brand-dark">
          {parcel.from} &rarr; {parcel.to}
        </h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colour[parcel.status] || 'bg-gray-100 text-gray-700'}`}>
          {parcel.status}
        </span>
      </div>
      <p className="mt-1 text-sm text-gray-500">
        {parcel.service} &middot; To: {parcel.recipient} &middot; ETA: {parcel.eta}
      </p>

      <ol className="mt-5 space-y-4 border-l-2 border-brand/30 pl-5">
        {parcel.history.map((h, i) => {
          const isLatest = i === lastIndex
          return (
            <li key={i} className="relative">
              {/* Dot — orange for latest, brand colour for others */}
              <span className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ${isLatest ? 'bg-orange-500 ring-2 ring-orange-300' : 'bg-brand'}`} />

              <div className="flex items-center gap-2">
                <p className={`text-sm ${isLatest ? 'font-extrabold text-orange-600' : 'font-semibold text-gray-800'}`}>
                  {statusIcon[h.event] || '📍'} {h.event}
                </p>
                {isLatest && (
                  <span className="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-600">
                    Latest
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500">{h.time} &middot; {h.place}</p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}