function PatientForm({
  form,
  handleChange,
  handleSubmit,
  editId
}) {
  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-3 align-items-end">

        <div className="col-md-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Age</label>
          <input
            type="number"
            name="age"
            className="form-control"
            value={form.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2">
          <label className="form-label">Gender</label>
          <select
            name="gender"
            className="form-select"
            value={form.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Disease</label>
          <input
            type="text"
            name="disease"
            className="form-control"
            value={form.disease}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-2">
          <button className="btn btn-primary w-100">
            {editId ? "Update Patient" : "Add Patient"}
          </button>
        </div>

      </div>
    </form>
  );
}

export default PatientForm;