import { useEffect, useState } from "react";
import { userService } from "../../services/userService";
import Loader from "../common/Loader";

const Portfolio = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const user = await userService.getCurrentUser();
        setProfile(user.freelancerProfile || {});
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  if (loading) return <Loader />;

  const items = profile.portfolio || [];

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>My Portfolio</h1>
        {items.length === 0 ? (
          <div className="empty-state">
            <p>No portfolio items yet.</p>
          </div>
        ) : (
          <div className="feature-grid">
            {items.map((p, i) => (
              <div key={i} className="feature-card">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{ width: "100%", borderRadius: 8 }}
                  />
                ) : (
                  <div style={{ fontSize: 36, marginBottom: 12 }}>🖼️</div>
                )}
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-link"
                  >
                    View Project
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
