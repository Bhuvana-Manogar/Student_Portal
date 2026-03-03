import { Link } from "react-router-dom";

const courses = [
  { id: "1", name: "React", description: "Frontend library for building UI" },
  { id: "2", name: "Node.js", description: "Backend JavaScript runtime" },
  { id: "3", name: "Python", description: "Powerful programming language" },
  { id: "4", name: "Java", description: "Object-Oriented programming language" },
  { id: "5", name: "SQL", description: "Database query language" },
  { id: "6", name: "Data Science", description: "Data analysis and ML" },
];

const Courses = () => {
  return (
    <div className="page">
      <h2>Courses</h2>

      <div className="course-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.name}</h3>
            <p>{course.description}</p>
            <Link to={`/courses/${course.id}`} className="view-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;