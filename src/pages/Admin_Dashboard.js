import React, { useEffect, useState } from "react";
import "../Style/Admin_Dashboard.css";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adminpass,setadminpass]=useState()
  const [check,setcheck]=useState(false)


   const url = process.env.REACT_APP_API_URL;
   const Pass = process.env.REACT_APP_API_ADMIN_PASS;

  const fetchOrders = () => {
    setLoading(true);
    setError(null);

    fetch(`${url}/api/orders/geting`) // backend API
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  // Refrash data
    const Refrash = () => {
      setLoading(true);
    fetch(`${url}/api/orders/geting`) // backend API
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch orders");
        return res.json();
      })
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleComplete = async (id, completed) => {
    setLoading(true);
    await fetch(`${url}/api/orders/${id}/complete`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    Refrash();
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    await fetch(`${url}/api/orders/${id}/delete`, { method: "DELETE" });
    fetchOrders()
    setLoading(false);

  };

      if (!check) {
    return (
      <div className="login-container">
        <h2>Admin Login</h2>
        <input
          type="password"
          placeholder="Enter Admin Password"
          value={adminpass}
          onChange={(e) => setadminpass(e.target.value)}
        />
        <button
          onClick={() => {
            if (adminpass === Pass) {
              setcheck(true);
            } else {
              alert("❌ Wrong password!");
            }
          }}
        >
          Login
        </button>
      </div>
    );
  }

  // if (loading) {
  //   return (
  //     <div className="loading-container">
  //       <div className="spinner"></div>
  //       <p>Loading orders...</p>
  //     </div>
  //   );
  // }

  if (error) {
    return (
      <div className="error-container">
        <p>⚠️ {error}</p>
        <p>Make sure your server is running.</p>
        <button className="btn retry-btn" onClick={fetchOrders}>
          Retry
        </button>
      </div>
    );
  }

  if(adminpass===Pass){
  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <button onClick={()=> Refrash()}>{loading?<div className="spinner"></div>: "Refrash"}</button>
          <li>Dashboard</li>
          <li>Orders</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <h2>Orders Management</h2>
        <h1>{loading?<div className="spinner"></div>: ""}</h1>
        <h2>Total Orders: {orders.length}</h2>
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Product</th>
                <th>Message</th>
                <th>Status</th>
                <th>Order Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{loading?"loding..":o.name}</td>
                  <td>{loading?"loding..":o.phone}</td>
                  <td>{loading?"loding..":o.email}</td>
                  <td>{loading?"loding..":o.product}</td>
                  <td>{loading?"loding..":o.message}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        o.completed ? "completed" : "pending"
                      }`}
                    >
                      {o.completed ? "Completed" : "Pending"}
                    </span>
                  </td>
                  <td>{new Date(o.orderDate).toLocaleString()}</td>
                  <td>
                    <button
                      className={`btn complete-btn ${o.completed ? "disabled-btn" : ""}`}
                      onClick={() => handleComplete(o._id, o.completed)}
                      disabled={o.completed || loading} 
                    >
                      {o.completed ? "" :loading?<div className="spinner"></div>: "Complete"}
                    </button>
                    <button
                      className="btn delete-btn"
                      onClick={() => handleDelete(o._id)}
                    >
                      {loading?<div className="spinner"></div>: "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
}
