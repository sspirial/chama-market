import RoleSelector from "./components/RoleSelector";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4">Chama Chain</h1>
        <p className="text-lg text-gray-700 mb-8">A startup platform connecting Investors and Loanees, with AI-powered moderation for secure, transparent interactions.</p>
        <div className="mb-8">
          <RoleSelector />
        </div>
        <div className="flex justify-center">
          <appkit-button />
        </div>
      </div>
    </main>
  );
}
