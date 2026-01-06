import Login from './pages/Login.jsx';
import Employees from './pages/Employees.jsx';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
              Employee Portal
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Manage personal details and records in one dashboard.
            </h1>
            <p className="mt-3 text-sm text-slate-300">
              Add new employees and review everything inserted instantly.
            </p>
          </div>
          <nav className="flex flex-wrap gap-3">
            <a
              href="#create"
              className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-sky-300 hover:text-sky-200"
            >
              Add Employee
            </a>
            <a
              href="#records"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-100"
            >
              View Records
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12">
        <section
          id="create"
          className="[&>div]:!min-h-0 [&>div]:rounded-3xl [&>div]:bg-white [&>div]:shadow-2xl [&>div]:text-slate-900"
        >
          <Login />
        </section>

        <section
          id="records"
          className="[&>div]:!min-h-0 [&>div]:rounded-3xl [&>div]:bg-white [&>div]:shadow-2xl [&>div]:text-slate-900"
        >
          <Employees />
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        &copy; {new Date().getFullYear()} WebOne Employees Dashboard
      </footer>
    </div>
  );
}

export default App;
