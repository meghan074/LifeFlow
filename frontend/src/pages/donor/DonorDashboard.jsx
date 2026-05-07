import Sidebar from '../../components/Sidebar'

function DonorDashboard() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-red-600 mb-10">
          Donor Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-6">

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              Available
            </h2>

            <p className="text-gray-500 mt-2">
              Current Donation Status
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              12
            </h2>

            <p className="text-gray-500 mt-2">
              Total Donations
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-red-600">
              O+
            </h2>

            <p className="text-gray-500 mt-2">
              Blood Group
            </p>
          </div>

        </div>

      </div>

    </div>
  )
}

export default DonorDashboard