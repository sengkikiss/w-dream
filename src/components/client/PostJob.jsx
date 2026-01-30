import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { jobService } from "../../services/jobService";

const PostJob = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");
  const isEdit = Boolean(editId);

  const [form, setForm] = useState({
    title: "",
    description: "",
    minBudget: "",
    maxBudget: "",
    duration: "one_to_four_weeks",
    skills: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    let mounted = true;
    (async () => {
      try {
        const res = await jobService.getJob(editId);
        const job = res.job || res;
        if (!mounted || !job) return;
        setForm({
          title: job.title || "",
          description: job.description || "",
          minBudget: job.budget?.min || "",
          maxBudget: job.budget?.max || "",
          duration: job.duration || "one_to_four_weeks",
          skills: job.skills?.join(", ") || "",
        });
      } catch (err) {
        console.error("Failed to load job for editing", err);
        setError("Unable to load job for editing");
      }
    })();
    return () => (mounted = false);
  }, [editId, isEdit]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title || !form.description) {
      setError("Title and description are required");
      return;
    }
    try {
      setLoading(true);
      const jobData = {
        title: form.title,
        description: form.description,
        budget: {
          min: form.minBudget || undefined,
          max: form.maxBudget || undefined,
        },
        duration: form.duration,
        skills: form.skills ? form.skills.split(",").map((s) => s.trim()) : [],
      };

      if (isEdit) {
        await jobService.updateJob(editId, jobData);
      } else {
        await jobService.postJob(jobData);
      }
      navigate("/my-jobs");
    } catch (err) {
      setError(err.message || "Failed to save job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h1>{isEdit ? "Edit Job" : "Post a Job"}</h1>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Min Budget</label>
              <input
                name="minBudget"
                type="number"
                value={form.minBudget}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Max Budget</label>
              <input
                name="maxBudget"
                type="number"
                value={form.maxBudget}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Duration</label>
            <select
              name="duration"
              value={form.duration}
              onChange={handleChange}
            >
              <option value="less_than_week">Less than a week</option>
              <option value="one_to_four_weeks">1 - 4 weeks</option>
              <option value="one_to_three_months">1 - 3 months</option>
              <option value="more_than_three_months">More than 3 months</option>
            </select>
          </div>
          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input name="skills" value={form.skills} onChange={handleChange} />
          </div>
          <button className="btn-primary" type="submit" disabled={loading}>
            {loading
              ? isEdit
                ? "Updating..."
                : "Posting..."
              : isEdit
                ? "Update Job"
                : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
