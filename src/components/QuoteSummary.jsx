export default function QuoteSummary({ quote }) {
  if (!quote) return null
  return (
    <div>
      <strong>Prima anual:</strong> ${quote.primaAnual.toFixed(2)}
    </div>
  )
}