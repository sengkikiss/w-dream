import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { proposalService } from "../../services/proposalService";
import Loader from "../common/Loader";

const AllProposals = () => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchAllProposals();
  }, []);

  const fetchAllProposals = async () => {
    try {
      const res = await proposalService.getAllMyProposals();
      setProposals(res.proposals || res || []);
    } catch (err) {
      console.error("Error fetching proposals:", err);
      setError("Failed to load proposals");
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (proposalId) => {
    if (!window.confirm("Accept this proposal?")) return;
    try {
      await proposalService.updateProposalStatus(proposalId, "accepted");
      // Refresh proposals
      fetchAllProposals();
      alert("Proposal accepted!");
    } catch (err) {
      alert("Failed to accept proposal");
    }
  };

  const handleReject = async (proposalId) => {
    if (!window.confirm("Reject this proposal?")) return;
    try {
      await proposalService.updateProposalStatus(proposalId, "rejected");
      // Refresh proposals
      fetchAllProposals();
      alert("Proposal rejected");
    } catch (err) {
      alert("Failed to reject proposal");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>All Proposals Received</h1>
        <p className="dashboard-subtitle">
          Total: {proposals.length} proposal(s)
        </p>
      </div>

      {error && <div className="error-message">{error}</div>}

      {proposals.length === 0 ? (
        <div className="empty-state">
          <p>No proposals received yet</p>
          <p className="empty-state-subtitle">
            Post a job to receive proposals from freelancers
          </p>
          <Link to="/post-job" className="btn-primary">
            Post a Job
          </Link>
        </div>
      ) : (
        <div className="proposals-container">
          {proposals.map((proposal) => (
            <div key={proposal._id} className="proposal-card">
              <div className="proposal-header">
                <div className="freelancer-info">
                  <div className="avatar">
                    {proposal.freelancerId?.profile?.firstName?.charAt(0) || "?"}
                    {proposal.freelancerId?.profile?.lastName?.charAt(0) || ""}
                  </div>
                  <div>
                    <h3>
                      {proposal.freelancerId?.profile?.firstName}{" "}
                      {proposal.freelancerId?.profile?.lastName}
                    </h3>
                    <p className="freelancer-email">
                      {proposal.freelancerId?.email}
                    </p>
                  </div>
                </div>
                <span className={`status-badge ${proposal.status}`}>
                  {proposal.status}
                </span>
              </div>

              {/* Job Info */}
              <div className="proposal-job-info">
                <h4>Job: {proposal.jobId?.title || "Unknown Job"}</h4>
                <Link to={`/job/${proposal.jobId?._id}`} className="view-job-link">
                  View Job Details →
                </Link>
              </div>

              {/* Proposal Details */}
              <div className="proposal-details">
                <div className="detail-item">
                  <span className="label">💰 Proposed Rate:</span>
                  <span className="value">${proposal.proposedRate}</span>
                </div>
                <div className="detail-item">
                  <span className="label">⏱️ Duration:</span>
                  <span className="value">{proposal.estimatedDuration}</span>
                </div>
                <div className="detail-item">
                  <span className="label">📅 Submitted:</span>
                  <span className="value">
                    {new Date(proposal.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Cover Letter */}
              <div className="proposal-cover-letter">
                <h4>Cover Letter:</h4>
                <p>{proposal.coverLetter}</p>
              </div>

              {/* Actions */}
              {proposal.status === "pending" && (
                <div className="proposal-actions">
                  <button
                    onClick={() => handleAccept(proposal._id)}
                    className="btn-primary"
                  >
                    ✅ Accept Proposal
                  </button>
                  <button
                    onClick={() => handleReject(proposal._id)}
                    className="btn-logout"
                  >
                    ❌ Reject Proposal
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllProposals;