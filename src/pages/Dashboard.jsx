import { useAuth } from "../hooks/useAuth";
import ClientDashboard from "../components/client/ClientDashboard";
import FreelancerDashboard from "../components/freelancer/FreelancerDashboard";

const Dashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <div>Please login first</div>;
  }

  return (
    <div className="dashboard">
      {user.role === "client" ? <ClientDashboard /> : <FreelancerDashboard />}
    </div>
  );
};

export default Dashboard;
