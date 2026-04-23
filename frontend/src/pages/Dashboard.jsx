import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [grievances, setGrievances] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Academic"
  });

  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch all grievances
  const fetchData = async () => {
    const res = await API.get("/grievances");
    setGrievances(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Create or Update grievance
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editItem) {
      await API.put(`/grievances/${editItem._id}`, form);
      setEditItem(null);
    } else {
      await API.post("/grievances", form);
    }

    setForm({ title: "", description: "", category: "Academic" });
    fetchData();
  };

  // Delete grievance
  const deleteItem = async (id) => {
    await API.delete(`/grievances/${id}`);
    fetchData();
  };

  // Search grievance
  const searchData = async () => {
    if (!search) return fetchData();

    const res = await API.get(`/grievances/search?title=${search}`);
    setGrievances(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-100 min-h-screen">

        {/* HEADER */}
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

        {/* FORM */}
        <div className="bg-white p-4 rounded shadow mb-4">
          <h3 className="font-semibold mb-2">
            {editItem ? "Update Grievance" : "Submit Grievance"}
          </h3>

          <form onSubmit={handleSubmit} className="grid gap-2">

            <input
              className="border p-2 rounded"
              value={form.title}
              placeholder="Title"
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <input
              className="border p-2 rounded"
              value={form.description}
              placeholder="Description"
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />

            <select
              className="border p-2 rounded"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
            >
              <option>Academic</option>
              <option>Hostel</option>
              <option>Transport</option>
              <option>Other</option>
            </select>

            <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
              {editItem ? "Update" : "Submit"}
            </button>
          </form>
        </div>

        {/* SEARCH */}
        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 rounded w-full"
            placeholder="Search by title..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="bg-blue-500 text-white px-4 rounded"
            onClick={searchData}
          >
            Search
          </button>

          <button
            className="bg-gray-400 text-white px-4 rounded"
            onClick={fetchData}
          >
            Reset
          </button>
        </div>

        {/* LIST */}
        <div className="grid md:grid-cols-2 gap-4">
          {grievances.map((g) => (
            <div
              key={g._id}
              className="bg-white p-4 rounded shadow hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg">{g.title}</h3>

              <p className="text-gray-600">{g.description}</p>

              <div className="flex justify-between mt-2">
                <span className="text-sm text-blue-500">
                  {g.category}
                </span>

                <span
                  className={`text-sm px-2 py-1 rounded ${
                    g.status === "Pending"
                      ? "bg-yellow-200 text-yellow-800"
                      : "bg-green-200 text-green-800"
                  }`}
                >
                  {g.status}
                </span>
              </div>

              {/* DATE (IMPORTANT FOR PDF ✔) */}
              <p className="text-sm text-gray-500 mt-1">
                {new Date(g.date).toLocaleString()}
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex gap-2 mt-3">

                <button
                  className="bg-orange-400 text-white px-3 py-1 rounded hover:bg-orange-500"
                  onClick={() => {
                    setForm({
                      title: g.title,
                      description: g.description,
                      category: g.category
                    });
                    setEditItem(g);
                  }}
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  onClick={() => deleteItem(g._id)}
                >
                  Delete
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
}

export default Dashboard;