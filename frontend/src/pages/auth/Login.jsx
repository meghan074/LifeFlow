import Navbar from '../../components/Navbar'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-red-100 to-white flex items-center justify-center">

        <div className="bg-white w-[400px] p-10 rounded-2xl shadow-2xl">

          <div className="text-center mb-8">

            <h1 className="text-5xl font-bold text-red-600 mb-3">
              Welcome
            </h1>

            <p className="text-gray-500">
              Login to continue to LifeFlow
            </p>

          </div>

          <div className="space-y-5">

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:border-red-500"
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full border border-gray-300 p-4 rounded-xl outline-none focus:border-red-500"
            />

            <button className="w-full bg-red-600 text-white p-4 rounded-xl hover:bg-red-700 transition text-lg font-semibold">
              Login
            </button>

            <p className="text-center mt-6 text-gray-600">
              Don’t have an account?{" "}

              <Link
                to="/register"
                className="text-red-600 font-semibold"
              >
                Register
              </Link>
            </p>

          </div>

        </div>

      </div>
    </>
  )
}

export default Login