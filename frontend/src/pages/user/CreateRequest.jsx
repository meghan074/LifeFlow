import Sidebar from '../../components/Sidebar'

function CreateRequest() {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 p-10 bg-gray-100 min-h-screen">

        <h1 className="text-4xl font-bold text-red-600 mb-10">
          Emergency Blood Request
        </h1>

        <div className="bg-white p-10 rounded-2xl shadow-lg max-w-3xl">

          <div className="grid grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Patient Name"
              className="border p-4 rounded-xl"
            />

            <select className="border p-4 rounded-xl">
              <option>Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </select>

            <input
              type="text"
              placeholder="Hospital Name"
              className="border p-4 rounded-xl"
            />

            <input
              type="text"
              placeholder="Units Required"
              className="border p-4 rounded-xl"
            />

          </div>

          <textarea
            placeholder="Emergency Details"
            className="w-full border p-4 rounded-xl mt-6 h-40"
          />

          <button className="mt-8 bg-red-600 text-white px-8 py-4 rounded-xl hover:bg-red-700">
            Submit Emergency Request
          </button>

        </div>

      </div>

    </div>
  )
}

export default CreateRequest