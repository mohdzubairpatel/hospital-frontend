import { useEffect, useState } from "react";
import axios from "axios";
import PatientForm from "../components/PatientForm";
import PatientTable from "../components/PatientTable";
import StatsCards from "../components/StatsCards";

const API_URL = "https://hospital-backend-syl0.onrender.com";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    disease: "",
  });
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // ✅ Fetch Patients
  const fetchPatients = async () => {
    try {
      const res = await axios.get(`${API_URL}/patients`);

      if (Array.isArray(res.data)) {
        setPatients(res.data);
      } else {
        setPatients([]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setPatients([]);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // ✅ Handle Form Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Submit (Add / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/patients/${editId}`, form);
        setSuccessMessage("Patient updated successfully!");
        setEditId(null);
      } else {
        await axios.post(`${API_URL}/patients`, form);
        setSuccessMessage("Patient added successfully!");
      }

      setForm({ name: "", age: "", gender: "", disease: "" });

      await fetchPatients();
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  // ✅ Delete
  const deletePatient = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/patients/${id}`);
        setSuccessMessage("Patient deleted successfully!");
        await fetchPatients();
      } catch (error) {
        console.error("Delete error:", error);
      }
    }
  };

  // ✅ Edit
  const handleEdit = (patient) => {
    setForm({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      disease: patient.disease,
    });
    setEditId(patient.id);
  };

  // ✅ Safe Filter
  const filteredPatients = Array.isArray(patients)
    ? patients.filter(
        (patient) =>
          patient.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          patient.disease?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // ✅ Auto clear success message
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage("");
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  return (
    <div className="container-fluid py-4 px-5 bg-light min-vh-100">
      {/* Title */}
      <div className="py-3 mb-4 border-bottom">
        <h2 className="fw-bold text-primary text-center">
          Hospital Management System
        </h2>
      </div>

      {/* Success Alert */}
      {successMessage && (
        <div className="alert alert-success shadow-sm">
          {successMessage}
        </div>
      )}

      {/* Stats */}
      <div className="mb-4">
        <StatsCards patients={patients} />
      </div>

      {/* Form */}
      <div className="card shadow-sm p-4 mb-4 border-0">
        <PatientForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editId={editId}
        />
      </div>

      {/* Search */}
      <div className="row mb-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control shadow-sm"
            placeholder="Search by name or disease..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <h5 className="mb-3 fw-semibold">Patient Records</h5>

          <PatientTable
            patients={filteredPatients}
            handleEdit={handleEdit}
            deletePatient={deletePatient}
          />
        </div>
      </div>
    </div>
  );
}

export default Patients;