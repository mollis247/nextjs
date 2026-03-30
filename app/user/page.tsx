import { dbConnect } from "../lib/dbConnect"
import UserModel from "../models/user"
import { deleteUser } from "../actions/User"

export default async function UserPage() {
  await dbConnect()

  const users = await UserModel.find()
    .sort({ createdAt: -1 })
    .lean()

  if (!users || users.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 text-lg">
        No users found
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          User Directory
        </h1>
        <p className="text-gray-500">
          Manage and view all registered users
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((user: any) => (
          <div
            key={user._id.toString()}
            className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition duration-300 p-6 border border-gray-100 hover:-translate-y-2"
          >
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-4">
              {user.firstname?.charAt(0)}
            </div>

            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition">
              {user.firstname} {user.lastname}
            </h2>

            <p className="text-gray-500 text-sm mt-1 mb-4">
              {user.email}
            </p>

            <div className="text-sm text-gray-600 space-y-1 mb-4">
              <p>📞 {user.phone || "N/A"}</p>
              <p>🆔 {user._id.toString().slice(0, 8)}...</p>
            </div>

            <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
              <form action={deleteUser}>
                <input type="hidden" name="userId" value={user._id.toString()} />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition font-medium text-sm"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}