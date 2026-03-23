import { History, CheckCircle, Clock, Wrench } from 'lucide-react';

export default function ServiceHistory() {
  const history = [
    { id: 'SH-102', date: 'Mar 12, 2026', service: 'Full Engine Tune-up', type: 'Maintenance', status: 'Completed', cost: '$450.00' },
    { id: 'SH-101', date: 'Jan 05, 2026', service: 'Brake Pad Replacement', type: 'Repair', status: 'Completed', cost: '$280.00' },
  ];

  return (
    <div className="page-container animate-in">
      <div className="table-container card-fluid">
        <table className="data-table">
          <thead>
            <tr>
              <th>Service ID</th>
              <th>Date</th>
              <th>Description</th>
              <th>Type</th>
              <th>Status</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {history.map(h => (
              <tr key={h.id}>
                <td style={{ fontWeight: 600 }}>{h.id}</td>
                <td>{h.date}</td>
                <td>{h.service}</td>
                <td>{h.type}</td>
                <td><span className="badge badge-green">{h.status}</span></td>
                <td style={{ color: 'var(--accent-success)', fontWeight: 700 }}>{h.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


