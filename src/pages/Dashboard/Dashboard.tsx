import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';

function Dashboard() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
          Navigation complete
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Dashboard page</h1>
        <p className="mt-4 text-sm leading-6 text-slate-300">
          The login button now routes here, so the click moves to a different
          page.
        </p>

        <Button asChild className="mt-6">
          <Link to="/">Back to login</Link>
        </Button>
      </div>
    </div>
  );
}

export default Dashboard;
