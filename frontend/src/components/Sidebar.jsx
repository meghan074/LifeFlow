import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-red-600 text-white p-6 flex flex-col justify-between">

      <div>

        <h1 className="text-3xl font-bold mb-10">
          LifeFlow
        </h1>

        <div className="space-y-6 text-lg">

          <Link
            to="/dashboard"
            className="block hover:text-red-200"
          >
            Dashboard
          </Link>

          <Link
            to="/create-request"
            className="block hover:text-red-200"
          >
            Emergency Requests
          </Link>

          <Link
            to="/donor-dashboard"
            className="block hover:text-red-200"
          >
            Donor Dashboard
          </Link>

          <Link
            to="/hospital-dashboard"
            className="block hover:text-red-200"
          >
            Hospital Dashboard
          </Link>

          <Link
            to="/admin-dashboard"
            className="block hover:text-red-200"
          >
            Admin Dashboard
          </Link>

        </div>

      </div>

      <button className="bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-100">
        Logout
      </button>

    </div>
  )
}

export default Sidebar