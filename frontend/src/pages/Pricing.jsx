import { api } from '../lib/api';

export default function Pricing(){
  const sub = async () => {
    const { url } = await api('/billing/checkout/subscription', { method: 'POST' });
    window.location.href = url;
  };
  const oneoff = async () => {
    const { url } = await api('/billing/checkout/oneoff', { method: 'POST' });
    window.location.href = url;
  };
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Pricing</h1>
      <div className="border p-4 rounded">
        <h2 className="text-xl font-bold">Pro Subscription</h2>
        <button className="mt-2 border px-3 py-2" onClick={sub}>Subscribe</button>
      </div>
      <div className="border p-4 rounded">
        <h2 className="text-xl font-bold">One-off Pack</h2>
        <button className="mt-2 border px-3 py-2" onClick={oneoff}>Buy Once</button>
      </div>
    </div>
  );
}
