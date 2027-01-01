
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // Form states
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [status, setStatus] = useState("Applied");

  // Application states
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = "http://localhost:5000/api/jobs";

  // Search and filter applications
const filteredJobs = jobs.filter((job) => {
  const search = searchTerm.toLowerCase();

  const matchesSearch =
    (job.companyName || "").toLowerCase().includes(search) ||
    (job.jobRole || "").toLowerCase().includes(search) ||
    (job.location || "").toLowerCase().includes(search);

  const matchesStatus =
    statusFilter === "All" || job.status === statusFilter;

  return matchesSearch && matchesStatus;
});
  // Dashboard statistics
  const totalJobs = jobs.length;

  const appliedCount = jobs.filter(
    (job) => job.status === "Applied"
  ).length;

  const interviewCount = jobs.filter(
    (job) => job.status === "Interview"
  ).length;

  const selectedCount = jobs.filter(
    (job) => job.status === "Selected"
  ).length;

  const rejectedCount = jobs.filter(
    (job) => job.status === "Rejected"
  ).length;

  // Get all job applications
  const fetchJobs = async () => {
    try {
      const response = await axios.get(API_URL);
      setJobs(response.data);
      setError("");
    } catch (error) {
      setError("Unable to load job applications. Check your backend.");
      console.error("Fetch Jobs Error:", error);
    }
  };

  // Load applications when page opens
  useEffect(() => {
    fetchJobs();
  }, []);

  // Add a new job application
  const addJob = async (e) => {
    e.preventDefault();

    // Validate company name
    if (companyName.trim().length < 2) {
      setError("Company name must contain at least 2 characters.");
      setSuccess("");
      return;
    }

    // Validate job role
    if (jobRole.trim().length < 2) {
      setError("Job role must contain at least 2 characters.");
      setSuccess("");
      return;
    }

    // Validate location
    if (location.trim().length < 2) {
      setError("Location must contain at least 2 characters.");
      setSuccess("");
      return;
    }

    // Create job application
    try {
      const newJob = {
        companyName: companyName.trim(),
        jobRole: jobRole.trim(),
        location: location.trim(),
        salary: salary.trim(),
        status
      };

      await axios.post(API_URL, newJob);

      // Clear form
      setCompanyName("");
      setJobRole("");
      setLocation("");
      setSalary("");
      setStatus("Applied");

      setError("");
      setSuccess("Job application added successfully!");

      await fetchJobs();

    } catch (error) {
      if (error.response) {
        setError(
          error.response.data.message ||
          "Server error. Please try again."
        );
      } else if (error.request) {
        setError(
          "Cannot connect to server. Please check your backend."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }

      setSuccess("");
      console.error("Add Job Error:", error);
    }
  };

  // Delete a job application
  const deleteJob = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/${id}`);

      setSuccess("Job application deleted successfully!");
      setError("");

      await fetchJobs();

    } catch (error) {
      setError("Unable to delete job application.");
      setSuccess("");
      console.error("Delete Job Error:", error);
    }
  };

  // Update job application status
  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`${API_URL}/${id}`, {
        status: newStatus
      });

      setSuccess("Application status updated!");
      setError("");

      await fetchJobs();

    } catch (error) {
      setError("Unable to update application status.");
      setSuccess("");
      console.error("Update Status Error:", error);
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <h1>JobTrack</h1>
        <p>Track your job applications in one place.</p>
      </header>

      <main className="container">

        {/* Dashboard */}
        <section className="dashboard">

          <div className="stat-card">
            <h3>Total Applications</h3>
            <p>{totalJobs}</p>
          </div>

          <div className="stat-card">
            <h3>Applied</h3>
            <p>{appliedCount}</p>
          </div>

          <div className="stat-card">
            <h3>Interview</h3>
            <p>{interviewCount}</p>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <p>{selectedCount}</p>
          </div>

          <div className="stat-card">
            <h3>Rejected</h3>
            <p>{rejectedCount}</p>
          </div>

        </section>

        {/* Add Job Form */}
        <section className="form-section">
          <h2>Add Job Application</h2>

          <form onSubmit={addJob}>

            <input
              type="text"
              placeholder="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Job Role"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Salary (Example: 4 LPA)"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <button type="submit">
              Add Application
            </button>

          </form>
        </section>

        {/* Error and Success Messages */}
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}

        {/* Job Applications */}
        <section className="jobs-section">

          <h2>Your Job Applications ({jobs.length})</h2>

          {/* Search */}
          <input
            type="text"
            placeholder="Search by company, role or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          {/* Display Applications */}
          {filteredJobs.length === 0 ? (
            <p>No matching job applications found!</p>
          ) : (
            <div className="jobs-list">

              {filteredJobs.map((job) => (
                <div className="job-card" key={job._id}>

                  <h3>{job.companyName}</h3>

                  <p>
                    <strong>Role:</strong> {job.jobRole}
                  </p>

                  <p>
                    <strong>Location:</strong> {job.location}
                  </p>

                  <p>
                    <strong>Salary:</strong> {job.salary || "Not specified"}
                  </p>

                  {/* Update Status */}
                  <label>
                    Status:{" "}
                    <select
                      value={job.status}
                      onChange={(e) =>
                        updateStatus(job._id, e.target.value)
                      }
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </label>

                  {/* Delete Application */}
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => deleteJob(job._id)}
                  >
                    Delete
                  </button>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
