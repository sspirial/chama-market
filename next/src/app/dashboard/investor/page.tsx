export default function InvestorDashboard() {
  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 to-white flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-6 text-center">Investor Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Investments</h2>
            <div>View and manage your investments here.</div>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Portfolio</h2>
            <div>Monitor your portfolio performance.</div>
          </section>
        </div>
        <div className="grid gap-6 md:grid-cols-2 mt-6">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Interact with Loanees</h2>
            <div>Chat and collaborate with loanees.</div>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">AI Moderator (Gemini)</h2>
            <div>AI chat/decision system for dispute mediation.</div>
          </section>
        </div>
      </div>
    </main>
  );
}
