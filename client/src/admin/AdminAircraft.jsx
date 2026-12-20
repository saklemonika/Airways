import CrudPage from './CrudPage';
export default function AdminAircraft() {
  return <CrudPage title="Aircraft fleet" endpoint="/admin/aircraft"
    empty={{ registration: '', model: '', rows: 20, seatsPerRow: 6, businessRows: 3, status: 'active' }}
    fields={[
      { key: 'registration', label: 'Registration', required: true }, { key: 'model', label: 'Model', required: true },
      { key: 'rows', label: 'Rows', type: 'number' }, { key: 'seatsPerRow', label: 'Seats/row', type: 'number' },
      { key: 'businessRows', label: 'Business rows', type: 'number' },
      { key: 'status', label: 'Status', options: ['active', 'maintenance', 'retired'] },
    ]} />;
}
