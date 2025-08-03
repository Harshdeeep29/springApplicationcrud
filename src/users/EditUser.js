import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

export default function EditUsers() {

    let navigate=useNavigate();

    const[user,setUser]=useState({
        name:"",
        username:"",
        email:""
    })

    const{id}=useParams();
    
    const{name,username,email}=user;

   const onInputChange=(e)=>{
        setUser({...user, [e.target.name]:e.target.value})
   }

   useEffect(()=>{
    loadUser();
   },[])

   const onSubmit=async(e)=>{
    e.preventDefault();
    await axios.put(`http://localhost:9090/user/${id}`,user)
    navigate("/")
   } 

   const loadUser=async ()=>{
    const result= await axios.get(`http://localhost:9090/user/${id}`)
    setUser(result.data)
   }
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '500px' }}>
        <h3 className="text-center mb-4">Edit Form</h3>
        <form onSubmit={(e)=>onSubmit(e)}>
          {/* Name Field */}
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              name="name"
              value={name}
              onChange={(e)=>onInputChange(e)}
            />
          </div>

          {/* Username Field */}
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Choose a username"
              name="username"
              value={username}
              onChange={(e)=>onInputChange(e)}
            />
          </div>

          {/* Email Field */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              name="email"
              value={email}
              onChange={(e)=>onInputChange(e)}
            />
          </div>

          {/* Submit Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-outline-primary">
              Register
            </button>
            <Link type="" className="btn btn-outline-danger mt-3" to="/">
              cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
 