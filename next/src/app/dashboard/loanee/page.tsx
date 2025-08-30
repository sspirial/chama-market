export default function LoaneeDashboard() {
  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 to-white flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-6 text-center">Loanee Dashboard</h1>
        <div className="grid gap-6 md:grid-cols-2">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Apply for Loans</h2>
            <div>Submit loan applications and track status.</div>
          </section>
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Repayment Progress</h2>
            <div>View and manage your repayments.</div>
          </section>
        </div>
        <div className="grid gap-6 md:grid-cols-2 mt-6">
          <section className="bg-white rounded-xl shadow p-6">
            <h2 className="text-lg font-semibold mb-2">Communicate with Investors</h2>
            <div>Chat and collaborate with investors.</div>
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
