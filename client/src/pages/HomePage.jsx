import { useEffect, useState } from 'react';
import { apiFetch } from '../api';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const [district, setDistrict] = useState('Kampala');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  async function load() {
    setLoading(true); setError('');
    try { setItems(await apiFetch(`/medicines/availability?search=${encodeURIComponent(search)}&district=${encodeURIComponent(district)}`)); }
    catch (err) { setError(err.message || 'Availability could not be loaded.'); }
    finally { setLoading(false); }
  }
  useEffect(() => { const timer = setTimeout(load, 300); return () => clearTimeout(timer); }, [search, district]);
  return <div><section className="hero-section"><div><p className="hero-kicker">EAST AFRICA MEDICINE VISIBILITY</p><h1>Know what is<br/><em>on the shelf.</em></h1><p className="hero-copy">Find participating pharmacies reporting essential medicine availability. Confirm before you travel.</p></div><div className="hero-stamp"><span>LIVE</span><small>facility<br/>updates</small></div></section>
    <section className="search-panel" aria-label="Medicine availability search"><label className="sr-only" htmlFor="medicine-search">Search medicine</label><input id="medicine-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search generic name, e.g. amoxicillin"/><label className="sr-only" htmlFor="district-filter">Filter by district</label><select id="district-filter" value={district} onChange={e=>setDistrict(e.target.value)}><option>Kampala</option><option>Wakiso</option><option>Mukono</option><option>Nairobi</option></select></section>
    <section className="catalog-heading"><div><p className="section-kicker">AVAILABLE NEAR YOU</p><h2>{loading?'Checking shelves…':`${items.length} medicines reported`}</h2></div></section>
    {error && <section className="state-panel" role="alert"><h2>We could not check the shelves.</h2><p>{error}</p><button className="primary-button" onClick={load}>Try again</button></section>}
    <div className="medicine-grid">{!error && items.map(m=><article className="medicine-card" key={m.id}><div className="medicine-icon">+</div><div><p className="eyebrow">{m.form} · {m.packSize}</p><h3>{m.genericName}</h3><p className="medicine-strength">{m.strength}</p>{m.batches.map(b=><div className="facility-row" key={b.id}><span><strong>{b.facility.name}</strong><small>{b.facility.address||b.facility.district} · updated {new Date(b.lastUpdatedAt).toLocaleString()}</small></span><span className="status available">Available</span></div>)}</div></article>)}{!loading&&!error&&!items.length&&<section className="state-panel empty-panel"><span className="state-kicker">No fresh reports</span><h2>Try another medicine or district.</h2><p>Availability depends on participating facilities keeping stock records current.</p></section>}</div></div>;
}
