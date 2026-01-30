import { useEffect, useState } from "react";
import { userService } from "../../services/userService";
import Loader from "../common/Loader";

const ClientPortfolio = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const user = await userService.getCurrentUser();
        setProfile(user.clientProfile || {});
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
    <div className="profile-page">
      <div className="profile-container">
        <h1>Company Profile</h1>
        <div className="profile-card">
          <div className="profile-details">
            <div className="detail-row">
              <span className="detail-label">Company Name:</span>
              <span className="detail-value">{profile.companyName || "—"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Industry:</span>
              <span className="detail-value">{profile.industry || "—"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Posted Jobs:</span>
              <span className="detail-value">{profile.postedJobs || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientPortfolio;
