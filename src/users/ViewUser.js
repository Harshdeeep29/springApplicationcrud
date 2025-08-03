import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function ViewUser() {
    
    const[user,setUser]=useState({
        name:"",
        username:"",
        email:""
    })
    const { id } = useParams();

     
    
    useEffect(() => {
        loadUsers();
    }, []);
   
    const loadUsers = async () => {
        const result = await axios.get(`http://localhost:9090/user/${id}`);
        setUser(result.data);
    }


        const { name, username, email } = user;

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card shadow-lg border-0 rounded-4 p-4" style={{ width: '100%', maxWidth: '450px' }}>
        <div className="card-body text-center">
          <h3 className="card-title mb-3 text-primary">User Details</h3>

          <div className="mb-3">
            <h5 className="text-muted">Name</h5>
            <p className="fs-5 fw-semibold">{name}</p>
          </div>

          <div className="mb-3">
            <h5 className="text-muted">Username</h5>
            <p className="fs-5 fw-semibold">{username}</p>
          </div>

          <div className="mb-4">
            <h5 className="text-muted">Email</h5>
            <p className="fs-5 fw-semibold">{email}</p>
          </div>

          <Link to="/" className="btn btn-outline-primary w-100">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
    )
}
