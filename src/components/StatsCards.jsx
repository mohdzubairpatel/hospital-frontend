function StatsCards({ patients }) {
  const totalPatients = patients.length;

  const malePatients = patients.filter(
    (p) => p.gender === "Male"
  ).length;

  const femalePatients = patients.filter(
    (p) => p.gender === "Female"
  ).length;

  return (
    <div className="row g-3 mb-4">

      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 bg-primary text-white h-100">
          <div className="card-body text-center">
            <h6 className="fw-light">Total Patients</h6>
            <h2 className="fw-bold">{totalPatients}</h2>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 bg-success text-white h-100">
          <div className="card-body text-center">
            <h6 className="fw-light">Male Patients</h6>
            <h2 className="fw-bold">{malePatients}</h2>
          </div>
        </div>
      </div>

      <div className="col-12 col-md-4">
        <div className="card shadow-sm border-0 bg-danger text-white h-100">
          <div className="card-body text-center">
            <h6 className="fw-light">Female Patients</h6>
            <h2 className="fw-bold">{femalePatients}</h2>
          </div>
        </div>
      </div>

    </div>
  );
}

export default StatsCards;