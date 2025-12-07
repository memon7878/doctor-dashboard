import Card from '../components/Card';
import AppointmentTable from '../components/AppointmentTable';
import PatientList from '../components/PatientList';

// Chart imports
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { BarChart, Bar } from 'recharts';
import { PieChart, Pie, Cell } from 'recharts';

// Sample Data
const lineData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
];

const barData = [
  { name: 'Mon', value: 120 },
  { name: 'Tue', value: 200 },
  { name: 'Wed', value: 150 },
];

const pieData = [
  { name: 'Doctors', value: 8, color: '#8884d8' },
  { name: 'Patients', value: 120, color: '#82ca9d' },
  { name: 'Appointments', value: 45, color: '#ffc658' },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Doctor Dashboard</h1>

      {/* Cards */}
      <div className="cards" style={{ display: 'flex', gap: '20px' }}>
        <Card title="Patients" value="120" />
        <Card title="Appointments" value="45" />
        <Card title="Doctors" value="8" />
      </div>

      {/* Charts */}
      <div style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
        {/* Line Chart */}
        <div style={{ width: 300, height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <Line type="monotone" dataKey="value" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div style={{ width: 300, height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={{ width: 300, height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <div className="tables" style={{ marginTop: '40px' }}>
        <AppointmentTable />
        <PatientList />
      </div>
    </div>
  );
}

export default Dashboard;
