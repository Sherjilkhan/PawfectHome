import React, { useEffect, useState } from 'react';
import { API_BASE } from '../api';
import PetCard from '../components/PetCard';
import { Link } from 'react-router-dom';
// Optional: Using a Bootstrap Icons or similar for visuals

export default function Home(){
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/pets?limit=6`)
      .then(r => r.json())
      .then(data => {
        setFeatured(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="container my-5">
      {/* Hero Section (Jumbotron style) - Looks good! */}
      <div className="p-5 mb-4 bg-light rounded-3 shadow-sm border border-primary-subtle">
        <div className="container-fluid py-5 d-flex flex-column-reverse flex-md-row align-items-center justify-content-between">
          <div className="col-md-7 text-center text-md-start">
            <h1 className="display-4 fw-bold text-dark">
              Find Your New Best Friend <span className="text-primary">🐾</span>
            </h1>
            <p className="col-md-10 fs-5 mt-3 text-muted">
              Search wholesome companions available for adoption — give a pet a loving home.
            </p>
            {/* Enhanced Primary Button */}
            <Link 
              to="/pets" 
              className="btn btn-primary btn-lg mt-3 shadow-lg" 
              role="button"
            >
              Browse All Pets
            </Link>
          </div>
          
          {/* Hero Image */}
          <div className="col-md-5 d-flex justify-content-center mb-4 mb-md-0">
            <img 
              src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&q=60" 
              className="img-fluid rounded-4 shadow-lg" 
              style={{ maxWidth: '300px', objectFit: 'cover', aspectRatio: '1/1' }} 
              alt="Happy pet" 
            />
          </div>
        </div>
      </div>

      {/* Featured Pets Section */}
      <h2 className="border-bottom pb-2 mb-4 text-dark fw-bold">Featured Pets</h2>
      
      {loading ? (
        // Loading Spinner
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2 text-muted">Loading wonderful pets...</p>
        </div>
      ) : (
        // CORRECTED GRID STRUCTURE
        <div className="row g-4 justify-content-center"> 
          {featured.length ? (
            featured.slice(0, 6).map(p => (
              // Use Bootstrap columns for responsive grid layout
              <div key={p._id} className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex align-items-stretch">
                {/* The PetCard component should contain the actual card styling */}
                <PetCard pet={p} />
              </div>
            ))
          ) : (
            <p className="col-12 text-center text-muted fs-5 py-3">
              No featured pets available right now. Check back soon!
            </p>
          )}
        </div>
      )}
    </div>
  );
}