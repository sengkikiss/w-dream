import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { jobService } from "../../services/jobService";
import { useAuth } from "../../hooks/useAuth";
import Loader from "../common/Loader";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proposal, setProposal] = useState({
    coverLetter: "",
    proposedRate: "",
    estimatedDuration: "",
  });
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await jobService.getJob(id);
        setJob(res.job || res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  if (loading) return <Loader />;

  if (!job) return <div className="empty-state">Job not found</div>;

  const handleChange = (e) =>
    setProposal((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user || user.role !== "freelancer") {
      setMessage("Only freelancers can apply to jobs.");
      return;
    }
    try {
      await jobService.applyToJob(id, proposal);
      setMessage("Proposal submitted successfully");
      setTimeout(() => navigate("/my-proposals"), 1200);
    } catch (err) {
      setMessage(err.message || "Failed to submit proposal");
    }
  };

  const getClientId = (job) => {
    if (!job) return null;
    if (typeof job.clientId === "string") return job.clientId;
    return job.clientId?._id || job.clientId;
  };

  const isOwner =
    user && String(user.id || user._id) === String(getClientId(job));

  const handleDelete = async () => {
    if (!isOwner) return;
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await jobService.deleteJob(id);
      navigate("/my-jobs");
    } catch (err) {
      setMessage(err.message || "Failed to delete job");
    }
  };

  return (
    <div className="home-page">
      <div className="feature-card">
        <h2>{job.title}</h2>
        <p>{job.description}</p>
        <p>
          <strong>Budget:</strong>{" "}
          {job.budget?.min ? `$${job.budget.min}` : "-"}{" "}
          {job.budget?.max ? `- $${job.budget.max}` : ""}
        </p>
        <p>
          <strong>Duration:</strong> {job.duration}
        </p>

        {isOwner && (
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <Link to={`/post-job?id=${id}`} className="btn-secondary">
              Edit
            </Link>
            <button className="btn-logout" onClick={handleDelete}>
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Only freelancers can see and submit proposals */}
      {user?.role === "freelancer" && (
        <div className="feature-card" style={{ marginTop: 20 }}>
          <h3>Submit Proposal</h3>
          {message && <div className="error-message">{message}</div>}
          <form onSubmit={handleApply}>
            <div className="form-group">
              <label>Cover Letter</label>
              <textarea
                name="coverLetter"
                value={proposal.coverLetter}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Proposed Rate (USD)</label>
                <input
                  name="proposedRate"
                  type="number"
                  value={proposal.proposedRate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Estimated Duration</label>
                <input
                  name="estimatedDuration"
                  value={proposal.estimatedDuration}
                  onChange={handleChange}
                  placeholder="e.g. 2 weeks"
                  required
                />
              </div>
            </div>
            <button className="btn-primary" type="submit">
              Submit Proposal
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default JobDetails;
