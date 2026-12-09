import { useLocation } from 'react-router-dom';

// Replace this with the real page. Keep the route in App.jsx.
export default function PagePlaceholder({ title }) {
  const { pathname } = useLocation();
  return (
    <div className="mx-auto my-10 w-full max-w-[1600px] rounded-xl border border-dashed border-line p-12 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">Route: <code>{pathname}</code> — not built yet.</p>
    </div>
  );
}
