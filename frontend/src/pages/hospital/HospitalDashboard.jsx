import Sidebar from '../../components/Sidebar'

function HospitalDashboard() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-red-600 mb-10">
          Hospital Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              240
            </h2>

            <p className="text-gray-500 mt-2">
              Blood Units Available
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              15
            </h2>

            <p className="text-gray-500 mt-2">
              Active Emergencies
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              6
            </h2>

            <p className="text-gray-500 mt-2">
              Connected Donors
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default HospitalDashboard