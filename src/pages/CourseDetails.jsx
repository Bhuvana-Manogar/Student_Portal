import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { id } = useParams();

  return (
    <div className="page">
      <h2>Course Details</h2>
      <div className="card">
        <p>Course ID: {id}</p>
        <p>This is detailed information about the selected course.</p>
      </div>
    </div>
  );
};

export default CourseDetails;