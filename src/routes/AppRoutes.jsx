import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import NotFound from "../pages/NotFound";
import PrivateRoute from "./PrivateRoute";
import RoleBasedRoute from "./RoleBasedRoute";

// new imports for pages/components
import PostJob from "../components/client/PostJob";
import JobList from "../components/client/JobList";
import BrowseJobs from "../components/freelancer/BrowseJobs";
import JobDetails from "../components/freelancer/JobDetails";
import FreelancerPortfolio from "../components/freelancer/Portfolio";
import ClientPortfolio from "../components/client/Portfolio";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />

      {/* Client-only routes */}
      <Route
        path="/post-job"
        element={
          <PrivateRoute>
            <RoleBasedRoute allowedRoles={["client"]}>
              <PostJob />
            </RoleBasedRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/my-jobs"
        element={
          <PrivateRoute>
            <RoleBasedRoute allowedRoles={["client"]}>
              <JobList />
            </RoleBasedRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/my-portfolio"
        element={
          <PrivateRoute>
            <RoleBasedRoute allowedRoles={["freelancer"]}>
              <FreelancerPortfolio />
            </RoleBasedRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/client-portfolio"
        element={
          <PrivateRoute>
            <RoleBasedRoute allowedRoles={["client"]}>
              <ClientPortfolio />
            </RoleBasedRoute>
          </PrivateRoute>
        }
      />

      {/* Freelancer routes */}
      <Route
        path="/browse-jobs"
        element={
          <PrivateRoute>
            <RoleBasedRoute allowedRoles={["freelancer"]}>
              <BrowseJobs />
            </RoleBasedRoute>
          </PrivateRoute>
        }
      />

      <Route
        path="/job/:id"
        element={
          <PrivateRoute>
            <JobDetails />
          </PrivateRoute>
        }
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
