const stats = [
  { label: 'Active Members', value: '1,248' },
  { label: 'Labor Hours Banked', value: '9,420h' },
  { label: 'Machines Shared', value: '312' },
  { label: 'Livestock Swaps', value: '189' },
]

const laborLedger = [
  { id: 1, farmer: 'Ravi Patil', action: 'Helped in sowing', hours: '+6h' },
  { id: 2, farmer: 'Sunita Jadhav', action: 'Redeemed for harvest', hours: '-4h' },
  { id: 3, farmer: 'Shankar Kale', action: 'Irrigation support', hours: '+3h' },
]

const machinePool = [
  { id: 1, machine: 'Tractor', village: 'Niphad', creditCost: '5h/day' },
  { id: 2, machine: 'Harvester', village: 'Sinnar', creditCost: '8h/day' },
  { id: 3, machine: 'Power Weeder', village: 'Yeola', creditCost: '2h/day' },
]

function DashboardPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-amber-900 p-8 text-amber-50 shadow-xl">
        <h2 className="text-3xl font-extrabold tracking-tight">KisanSwap Village Exchange</h2>
        <p className="mt-2 max-w-2xl text-amber-100/90">
          Earn labor credits by helping neighbors today, then redeem those hours during your own peak season.
          Access tractors and harvesters from your community instead of taking fresh debt.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="rounded-2xl border border-amber-200 bg-white/80 p-5 shadow-sm">
            <p className="text-sm font-medium text-amber-700">{item.label}</p>
            <p className="mt-2 text-3xl font-black text-amber-950">{item.value}</p>
          </article>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5">
          <h3 className="text-xl font-extrabold text-emerald-950">Labor Ledger</h3>
          <p className="mt-1 text-sm text-emerald-900/80">
            Time credits are tracked in hours so labor exchange works without daily cash payments.
          </p>
          <div className="mt-4 space-y-3">
            {laborLedger.map((entry) => (
              <div key={entry.id} className="rounded-xl border border-emerald-200 bg-white p-3">
                <p className="text-sm font-bold text-emerald-900">{entry.farmer}</p>
                <p className="text-sm text-emerald-800">{entry.action}</p>
                <p className="text-lg font-black text-emerald-950">{entry.hours}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-sky-200 bg-sky-50/80 p-5">
          <h3 className="text-xl font-extrabold text-sky-950">Community Machinery Access</h3>
          <p className="mt-1 text-sm text-sky-900/80">
            Borrow nearby equipment with earned hours, improving utilization of machines already in the village.
          </p>
          <div className="mt-4 space-y-3">
            {machinePool.map((item) => (
              <div key={item.id} className="rounded-xl border border-sky-200 bg-white p-3">
                <p className="text-sm font-bold text-sky-900">{item.machine}</p>
                <p className="text-sm text-sky-800">{item.village}</p>
                <p className="text-lg font-black text-sky-950">{item.creditCost}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default DashboardPage
