import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    axios.get('http://localhost:5000/api/student/courses', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setCourses(res.data))
      .catch(err => console.error(err));

    axios.get('http://localhost:5000/api/student/assignments', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setAssignments(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">My Courses</h2>
      <ul className="mb-8">
        {courses.map(course => (
          <li key={course._id} className="p-2 bg-gray-100 mb-2 rounded">{course.name}</li>
        ))}
      </ul>

      <h2 className="text-xl font-bold mb-4">My Assignments</h2>
      <ul>
        {assignments.map(a => (
          <li key={a._id} className="p-2 border rounded mb-2">
            <strong>{a.title}</strong> — Due: {new Date(a.dueDate).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentDashboard;
