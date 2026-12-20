import CrudPage from './CrudPage';
export default function AdminCrew() {
  return <CrudPage title="Crew roster" endpoint="/admin/crew"
    empty={{ name: '', role: 'Pilot', licenseNo: '', experienceYears: 0, available: true }}
    fields={[
      { key: 'name', label: 'Name', required: true },
      { key: 'role', label: 'Role', options: ['Pilot', 'Co-Pilot', 'Cabin Crew', 'Engineer'] },
      { key: 'licenseNo', label: 'License no.' }, { key: 'experienceYears', label: 'Experience (yrs)', type: 'number' },
      { key: 'available', label: 'Available', type: 'checkbox' },
    ]} />;
}
