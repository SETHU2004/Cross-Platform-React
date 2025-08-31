import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Admin Dashboard</h1>

      <div className="flex flex-col gap-4">
        

        {/* Manage Products */}
        <button
          className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          onClick={() => navigate("/admin/products")}
        >
          Manage Products
        </button>

        {/* View Orders */}
        <button
          className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          onClick={() => navigate("/admin/orders")}
        >
          View Orders
        </button>
      </div>
    </div>
  );
}
