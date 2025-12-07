import React from 'react';
import './AppointmentTable.css';

function AppointmentTable() {
  const appointments = [
    { id: 1, patient: 'John Doe', date: '2025-12-08', time: '10:00 AM' },
    { id: 2, patient: 'Jane Smith', date: '2025-12-08', time: '11:00 AM' },
    { id: 3, patient: 'Bob Johnson', date: '2025-12-08', time: '12:00 PM' }
  ];

  return (
    <div className="table-container">
      <h3>Appointments</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(a => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>{a.patient}</td>
              <td>{a.date}</td>
              <td>{a.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AppointmentTable;
