import Navbar from '../../components/Navbar'
import { Link } from 'react-router-dom'

function Register() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-red-50 flex items-center justify-center">

        <div className="bg-white p-10 rounded-2xl shadow-2xl w-[450px]">

          <h1 className="text-4xl font-bold text-red-600 text-center mb-2">
            Create Account
          </h1>

          <p className="text-center text-gray-500 mb-8">
            Join LifeFlow Emergency Network
          </p>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border p-4 rounded-xl"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border p-4 rounded-xl"
            />

            <button className="w-full bg-red-600 text-white p-4 rounded-xl hover:bg-red-700">
              Register
            </button>

            <p className="text-center mt-4 text-gray-600">
              Already have an account?{" "}

              <Link
                to="/"
                className="text-red-600 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>
    </>
  )
}

export default Register