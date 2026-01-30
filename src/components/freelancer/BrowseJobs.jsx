import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jobService } from "../../services/jobService";
import Loader from "../common/Loader";

const BrowseJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await jobService.getJobs({ status: "open" });
        setJobs(res.jobs || res || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="home-page">
      <h2>Browse Jobs</h2>
      {jobs.length === 0 ? (
        <div className="empty-state">
          <p>No jobs found</p>
        </div>
      ) : (
        <div className="feature-grid">
          {jobs.map((job) => (
            <div key={job._id} className="feature-card">
              <h3>{job.title}</h3>
              <p>{job.description?.slice(0, 140)}...</p>
              <p>
                <strong>Budget:</strong>{" "}
                {job.budget?.min ? `$${job.budget.min}` : "-"}{" "}
                {job.budget?.max ? `- $${job.budget.max}` : ""}
              </p>
              <Link to={`/job/${job._id}`} className="btn-primary">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseJobs;
