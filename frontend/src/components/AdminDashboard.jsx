import React, { useEffect, useState } from 'react';
import { API_BASE } from '../api';

function useAdminHeader(){
  const pw = localStorage.getItem('adminPassword') || '';
  return { 'x-admin-password': pw };
}

export default function AdminDashboard(){
  const [pets, setPets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ 
    name:'', age:'', breed:'', species:'Dog', description:'', 
    gender:'', image:'', adoptionStatus:'available' 
  });
  const headers = useAdminHeader();

  const load = async () => {
    setLoading(true);
    try {
      const p = await fetch(`${API_BASE}/api/pets`).then(r=>r.json()).catch(()=>[]);
      setPets(p || []);
      const reqs = await fetch(`${API_BASE}/api/adoptions`, { headers }).then(r=>r.ok ? r.json() : []).catch(()=>[]);
      setRequests(reqs || []);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const url = editing ? `${API_BASE}/api/pets/${editing}` : `${API_BASE}/api/pets`;
      const method = editing ? 'PUT' : 'POST';

      const res = await fetch(url, { 
        method, 
        headers:{...headers,'Content-Type':'application/json'}, 
        body: JSON.stringify(form) 
      });

      if (!res.ok) throw new Error(`Server returned status: ${res.status}`);

      // Reset form and reload data
      setForm({ name:'', age:'', breed:'', species:'Dog', description:'', gender:'', image:'', adoptionStatus:'available' });
      setEditing(null);
      load();
    } catch (err) { alert(`Error saving pet: ${err.message}`); }
  };

  const del = async (id) => {
    if (!window.confirm('Are you sure you want to delete this pet? This action cannot be undone.')) return;
    try {
        const res = await fetch(`${API_BASE}/api/pets/${id}`, { method:'DELETE', headers });
        if (!res.ok) throw new Error(`Server returned status: ${res.status}`);
        load();
    } catch (err) { alert(`Error deleting pet: ${err.message}`); }
  };

  const startEdit = (p) => {
    setEditing(p._id);
    setForm({
      name:p.name||'', age:p.age||'', breed:p.breed||'', species:p.species||'Dog',
      description:p.description||'', gender:p.gender||'', image:p.image||'', adoptionStatus:p.adoptionStatus||'available'
    });
  };

  const clearForm = () => {
    setEditing(null); 
    setForm({ name:'', age:'', breed:'', species:'Dog', description:'', gender:'', image:'', adoptionStatus:'available' });
  };

  const logout = () => {
    localStorage.removeItem('adminPassword');
    // Using window.location.replace to clear history after logout
    window.location.replace('/'); 
  };

  return (
    <div className="container py-4">
      {/* Header and Controls */}
      <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
        <h2 className="text-primary mb-0">🐾 Admin Dashboard</h2>
        <div>
          <button className="btn btn-outline-secondary me-2" onClick={load} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </button>
          <button className="btn btn-danger" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className='row g-4 mb-5'>
        {/* Pet Add/Edit Form (Column 1) */}
        <div className="col-md-5">
          <div className=" shadow-sm">
            <div className="card-body">
              <h4 className="card-title text-center mb-4">{editing ? 'Edit Pet Details' : 'Add New Pet'}</h4>
              <form onSubmit={submit}>
                <div className="mb-3">
                    <input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
                </div>
                <div className="row g-2">
                    <div className="col-md-6 mb-3">
                        <input className="form-control" placeholder="Age" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <input className="form-control" placeholder="Breed" value={form.breed} onChange={e=>setForm({...form,breed:e.target.value})} />
                    </div>
                </div>
                <div className="row g-2">
                    <div className="col-md-6 mb-3">
                        <select className="form-select" value={form.species} onChange={e=>setForm({...form,species:e.target.value})}>
                            <option value="Dog">Dog</option><option value="Cat">Cat</option><option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="col-md-6 mb-3">
                        <input className="form-control" placeholder="Gender" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})} />
                    </div>
                </div>
                <div className="mb-3">
                    <input className="form-control" placeholder="Image URL (e.g., Unsplash link)" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
                </div>
                <div className="mb-3">
                    <textarea className="form-control" placeholder="Description of the pet" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows="3"></textarea>
                </div>
                <div className="mb-4">
                    <label className="form-label small text-muted">Adoption Status</label>
                    <select className="form-select" value={form.adoptionStatus} onChange={e=>setForm({...form,adoptionStatus:e.target.value})}>
                        <option value="available">Available</option>
                        <option value="pending">Pending</option>
                        <option value="adopted">Adopted</option>
                    </select>
                </div>
                
                <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                  <button className="btn btn-success" type="submit">
                    {editing ? 'Update Pet' : 'Add Pet'}
                  </button>
                  <button className="btn btn-outline-secondary" type="button" onClick={clearForm}>
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Adoption Requests (Column 2) */}
        <div className="col-md-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="card-title mb-3">Adoption Requests ({requests.length})</h4>
              <div className="list-group list-group-flush" style={{maxHeight:'500px', overflowY:'auto'}}>
                {loading && requests.length === 0 ? (
                    <p className="text-center text-muted">Loading requests...</p>
                ) : requests.length ? requests.map(r => (
                  <div key={r._id} className="list-group-item">
                    <div className="d-flex w-100 justify-content-between">
                      <h6 className="mb-1">{r.name}</h6>
                      <small className="text-muted">For: **{r.petId?.name || 'Unknown Pet'}**</small>
                    </div>
                    <p className="mb-1 small text-truncate">{r.reason}</p>
                    <small className="text-muted">{r.email} | {r.phone}</small>
                  </div>
                )) : (
                    <div className="alert alert-info text-center mt-3" role="alert">
                        No new adoption requests at this time.
                    </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

<h3 className="mb-3 border-bottom pb-2">All Registered Pets ({pets.length})</h3>

{loading && pets.length === 0 ? (
    <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div>
    </div>
) : (
    // ✨ Optimized Grid Class: Now scales up to 5 columns on extra-large screens (Bootstrap default)
    // We'll use row-cols-md-3, row-cols-lg-4, and row-cols-xl-5 for density.
    <div style={{display:"flex", flexDirection:"row", flexWrap:"wrap", gap:"0.5rem"}}>
      {pets.map(p => (
        <div className="col" key={p._id}>
          {/* Pet Card component remains the same */}
          <div className="card h-100 shadow-sm">
            <img 
              src={p.image || 'https://via.placeholder.com/400x300?text=No+Image'} 
              className="card-img-top" 
              alt={p.name} 
              style={{ height: '300px', objectFit: 'cover' }}
            />
            <div className="card-body">
              <h5 className="card-title text-primary">{p.name}</h5>
              <p className="card-text small text-muted mb-2">
                  {p.breed} • {p.species} • {p.age} years
              </p>
              <span className={`badge ${p.adoptionStatus === 'available' ? 'bg-success' : p.adoptionStatus === 'pending' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                  {p.adoptionStatus.charAt(0).toUpperCase() + p.adoptionStatus.slice(1)}
              </span>
            </div>
            <div className="card-footer d-flex justify-content-between">
              <button className="btn btn-sm btn-outline-primary w-50 me-2" onClick={() => startEdit(p)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger w-50" onClick={() => del(p._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
)}
    </div>
  );
}