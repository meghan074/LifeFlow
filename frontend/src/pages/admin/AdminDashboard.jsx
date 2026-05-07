import Sidebar from '../../components/Sidebar'

function AdminDashboard() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-red-600 mb-10">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-4 gap-6">

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              350
            </h2>

            <p className="text-gray-500 mt-2">
              Total Users
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              120
            </h2>

            <p className="text-gray-500 mt-2">
              Active Donors
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              28
            </h2>

            <p className="text-gray-500 mt-2">
              Hospitals Connected
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              42
            </h2>

            <p className="text-gray-500 mt-2">
              Active Emergencies
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default AdminDashboard