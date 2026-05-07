function Navbar() {
  return (
    <div className="bg-white shadow-md px-10 py-4 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold text-red-600">
          LifeFlow
        </h1>

        <p className="text-sm text-gray-500">
          Emergency Blood Coordination Platform
        </p>
      </div>

      <div className="flex gap-8 text-gray-700 font-medium">
        <button className="hover:text-red-600 transition">
          Home
        </button>

        <button className="hover:text-red-600 transition">
          About
        </button>

        <button className="hover:text-red-600 transition">
          Contact
        </button>
      </div>

    </div>
  )
}

export default Navbar