import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';

export default function Home() {
    const[user,setUser] = useState([]);

    const{id}= useParams();

    useEffect(()=>{
        loadUsers();
    },[]);

    const loadUsers=async()=>{
        const result = await axios.get("http://localhost:9090/users");
        setUser(result.data);
    }

    const deletUser= async(id)=>{
        await axios.delete(`http://localhost:9090/user/${id}`)
        loadUsers();
    }

  return (
    <div className='container py-4'>
        <table className="table shadow border border-dark">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">Username</th>
      <th scope="col">Email</th>
      <th scope="col">Action</th>
    </tr>
  </thead>
  <tbody>
    {
        user.map((user,index)=>(
    <tr>
      <th scope="row" key={index}>{index+1}</th>
      <td>{user.name}</td>
      <td>{user.username}</td>
      <td>{user.email}</td>
      <td>
        <Link className='btn btn-dark mx-2' to={`/viewuser/${user.id}`}>View</Link>
        <Link className='btn btn-outline-dark mx-2' to={`/edituser/${user.id}`}>Edit</Link>
        <button className='btn btn-danger mx-2' onClick={()=>deletUser(user.id)}>Delete</button>
      </td>
    </tr>
        ))
    }
  </tbody>
</table>
    </div>
  )
}
