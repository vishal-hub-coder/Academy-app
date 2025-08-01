import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="text-center mt-10 px-4">
      <motion.h1 
        className="text-4xl font-bold text-gray-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Welcome to My Academy
      </motion.h1>

      <p className="text-gray-600 mt-4">
        Learn from the best courses, track your progress, and get certified.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
        <Link to="/login-student" className="bg-blue-500 px-6 py-2 text-white rounded hover:bg-blue-600">Student Login</Link>
        <Link to="/login-teacher" className="bg-green-500 px-6 py-2 text-white rounded hover:bg-green-600">Teacher Login</Link>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Course Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 shadow-md bg-white rounded">Web Development</div>
          <div className="p-4 shadow-md bg-white rounded">Data Science</div>
          <div className="p-4 shadow-md bg-white rounded">Mobile Apps</div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Pricing</h2>
        <div className="flex justify-center gap-6">
          <div className="p-6 bg-white shadow rounded">Free</div>
          <div className="p-6 bg-white shadow rounded">Pro</div>
          <div className="p-6 bg-white shadow rounded">Enterprise</div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
