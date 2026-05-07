import Sidebar from '../components/Sidebar'

function DashboardLayout() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-red-600 mb-10">
          Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-6">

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
              35
            </h2>

            <p className="text-gray-500 mt-2">
              Emergency Requests
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              18
            </h2>

            <p className="text-gray-500 mt-2">
              Hospitals Connected
            </p>
          </div>

        </div>

        <div className="bg-white mt-10 p-10 rounded-2xl shadow-lg">

          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Welcome to LifeFlow
          </h2>

          <p className="text-gray-600 leading-8 text-lg">
            LifeFlow is an emergency blood coordination platform
            designed to connect patients, donors, hospitals,
            and emergency coordinators in one centralized system.
          </p>

        </div>

        <div className="mt-10">

          <h2 className="text-3xl font-bold text-red-600 mb-6">
            Quick Actions
          </h2>

          <div className="grid grid-cols-3 gap-6">

            <button className="bg-red-600 text-white p-6 rounded-2xl shadow-lg hover:bg-red-700 transition">
              Create Emergency Request
            </button>

            <button className="bg-white text-red-600 p-6 rounded-2xl shadow-lg hover:bg-red-100 transition">
              View Donors
            </button>

            <button className="bg-white text-red-600 p-6 rounded-2xl shadow-lg hover:bg-red-100 transition">
              Find Hospitals
            </button>

          </div>

        </div>

        <div className="bg-white mt-10 p-10 rounded-2xl shadow-lg">

          <h2 className="text-3xl font-bold text-red-600 mb-6">
            Recent Emergency Requests
          </h2>

          <table className="w-full">

            <thead>

              <tr className="text-left border-b">

                <th className="py-4">Patient</th>

                <th>Blood Group</th>

                <th>Hospital</th>

                <th>Status</th>

              </tr>

            </thead>

            <tbody>

              <tr className="border-b">

                <td className="py-4">Rahul</td>

                <td>O+</td>

                <td>City Hospital</td>

                <td className="text-red-600 font-semibold">
                  Emergency
                </td>

              </tr>

              <tr className="border-b">

                <td className="py-4">Priya</td>

                <td>A+</td>

                <td>Care Hospital</td>

                <td className="text-green-600 font-semibold">
                  Resolved
                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default DashboardLayout