import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Using diverse icons: HouseHeart for Brand, PersonVcard for Profile, Key for Login, PlusCircle for Signup
import { HouseHeart, PersonVcard, Key, PlusCircle, BoxArrowRight, Cpu } from 'react-bootstrap-icons';

export default function Navbar(){
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm py-2">
      <div className="container-fluid container">
        
        {/* Brand/Logo - Using HouseHeart for a "Home/Adoption" theme */}
        <Link to="/" className="navbar-brand d-flex align-items-center fw-bolder text-primary">
            <HouseHeart className="me-2" size={26} />
            <span className="fs-4">PawfectHome</span>
        </Link>
        
        {/* Toggler button for mobile */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          
          {/* Left Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/pets" className="nav-link fw-semibold text-dark">Browse Pets</Link>
            </li>
          </ul>

          {/* Right Section: Auth and Admin Links */}
          <ul className="navbar-nav d-flex align-items-center">
            
            {user ? (
              // User Logged In
              <>
                {/* Profile Link - Using PersonVcard for personal/account info */}
                <li className="nav-item me-2">
                  <Link to="/profile" className="btn btn-primary btn-sm d-flex align-items-center">
                    <PersonVcard className="me-1" />
                    {user.name}
                  </Link>
                </li>
                {/* Logout Button */}
                <li className="nav-item me-3">
                  <button className="btn btn-outline-danger btn-sm d-flex align-items-center" onClick={handleLogout}>
                    <BoxArrowRight className="me-1" /> Logout
                  </button>
                </li>
              </>
            ) : (
              // User Logged Out
              <>
                {/* Login - Using Key for security/access */}
                <li className="nav-item me-2">
                  <Link to="/login" className="btn btn-outline-success btn-sm d-flex align-items-center">
                    <Key className="me-1" /> Login
                  </Link>
                </li>
                {/* Signup - Using PlusCircle for creating new entry */}
                <li className="nav-item me-3">
                  <Link to="/signup" className="btn btn-success btn-sm d-flex align-items-center">
                    <PlusCircle className="me-1" /> Sign Up
                  </Link>
                </li>
              </>
            )}
            
            {/* Admin Link - Using Cpu for technical/control access */}
            <li className="nav-item">
              <Link to="/admin/login" className="nav-link text-secondary small border-start border-secondary-subtle ps-3 d-flex align-items-center">
                <Cpu className="me-1" size={14} /> Admin
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}