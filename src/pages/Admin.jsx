import { Link, Outlet } from "react-router-dom";

const Admin = () => {
  return (
    <div className="page">
      <h2>Admin Panel</h2>

      <div className="admin-links">
        <Link to="add-course">Add Course</Link>
      </div>

      <Outlet />
    </div>
  );
};

export default Admin;