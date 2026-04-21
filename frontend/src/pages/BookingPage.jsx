function BookingPage() {
  return (
    <section className="space-y-5">
      <h2 className="text-3xl font-extrabold text-amber-950">Community Machinery Access</h2>
      <p className="text-amber-900/80">
        Need a tractor or harvester? Use earned labor credits from your village network instead of loans.
      </p>

      <form className="grid gap-4 rounded-2xl border border-amber-200 bg-white/80 p-6 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Machine Type</span>
          <input className="w-full rounded-lg border border-amber-300 px-3 py-2" placeholder="Tractor" />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Location</span>
          <input className="w-full rounded-lg border border-amber-300 px-3 py-2" placeholder="Village / District" />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Start Date</span>
          <input type="date" className="w-full rounded-lg border border-amber-300 px-3 py-2" />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Duration (days)</span>
          <input type="number" className="w-full rounded-lg border border-amber-300 px-3 py-2" placeholder="3" />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Available Hours</span>
          <input className="w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2" value="18h" readOnly />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-amber-900">Estimated Cost</span>
          <input className="w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2" value="10h" readOnly />
        </label>
        <button className="rounded-lg bg-amber-800 px-5 py-2 font-semibold text-amber-50 hover:bg-amber-700 md:col-span-2 md:w-fit">
          Request from Community Pool
        </button>
      </form>
    </section>
  )
}

export default BookingPage
