function PatientTable({
  patients,
  handleEdit,
  deletePatient
}) {
  return (
    <div className="mt-5">
      <h5 className="fw-semibold mb-3">Patient Records</h5>

      <div className="table-responsive">
        <table className="table table-hover table-bordered align-middle">
          <thead className="table-primary text-center">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Disease</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.disease}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm me-2"
                    onClick={() => handleEdit(patient)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deletePatient(patient.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {patients.length === 0 && (
              <tr>
                <td colSpan="6" className="text-muted">
                  No patients available
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientTable;