import React, { useState } from 'react';
import '../styles/Guarddash.css';
import bell from '../images/bell.png';

function Navbar() { 
    return <nav className='navbar'><img src={bell} alt="Notifications" /></nav>; 
}

function GuardDashboard() {
  const [filter, setFilter] = useState("date");

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
    console.log("Filtering by:", e.target.value);
  };

  return (
    <>
      <Navbar />
      <div className='overall-dash'>
        <h1>Student Logs</h1>

        <div className="filter-section">
          <select id="filter" value={filter} onChange={handleFilterChange}>
            <option value="date">Filtered by Date</option>
            <option value="time">Filtered by Time</option>
            <option value="grade">Filtered by Grade</option>
          </select>
        </div>

        <div className='dash'>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Name</th>
                  <th>School ID</th>
                  <th>Gender</th>
                  <th>Email</th>
                  <th>Grade</th>
                  <th>Section</th>
                  <th>Consent</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2025-08-22</td>
                  <td>08:30</td>
                  <td>Juan Dela Cruz</td>
                  <td>2023001</td>
                  <td>Male</td>
                  <td>juan@example.com</td>
                  <td>10</td>
                  <td>A</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td>2025-08-22</td>
                  <td>09:15</td>
                  <td>Maria Santos</td>
                  <td>2023002</td>
                  <td>Female</td>
                  <td>maria@example.com</td>
                  <td>11</td>
                  <td>B</td>
                  <td>No</td>
                </tr>
                <tr>
                  <td>2025-08-21</td>
                  <td>07:45</td>
                  <td>Carlos Reyes</td>
                  <td>2023003</td>
                  <td>Male</td>
                  <td>carlos@example.com</td>
                  <td>12</td>
                  <td>C</td>
                  <td>Yes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

export default GuardDashboard;
