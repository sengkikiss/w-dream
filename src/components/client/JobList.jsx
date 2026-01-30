import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobService } from "../../services/jobService";
import Loader from "../common/Loader";
import { useAuth } from "../../hooks/useAuth";

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await jobService.getMyJobs();
        setJobs(res.jobs || res || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (jobId) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await jobService.deleteJob(jobId);
      setJobs((prev) => prev.filter((j) => String(j._id) !== String(jobId)));
    } catch (err) {
      console.error("Delete failed", err);
      alert(err.message || "Failed to delete job");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2>My Jobs</h2>
      {jobs.length === 0 ? (
        <div className="empty-state">
          <p>You haven't posted any jobs yet.</p>
        </div>
      ) : (
        <div className="feature-grid">
          {jobs.map((job) => {
            const isOwner =
              user &&
              String(user.id || user._id) ===
                String(job.clientId?._id || job.clientId);
            return (
              <div key={job._id} className="feature-card">
                <h3>{job.title}</h3>
                <p>{job.description?.slice(0, 120)}...</p>
                <p>
                  <strong>Status:</strong> {job.status}
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <Link to={`/job/${job._id}`} className="btn-secondary">
                    View
                  </Link>
                  {isOwner && (
                    <>
                      <Link
                        to={`/post-job?id=${job._id}`}
                        className="btn-secondary"
                      >
                        Edit
                      </Link>
                      <button
                        className="btn-logout"
                        onClick={() => handleDelete(job._id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JobList;
