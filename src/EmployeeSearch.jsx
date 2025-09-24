import React, { useState } from "react";

export default function EmployeeSearch() {
  const [id, setId] = useState("");
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState(null);

  const fetchEmployee = async () => {
    try {
      setError(null);
      setEmployee(null);
      const response = await fetch(`http://localhost:8081/employees/${id}`);

      if (!response.ok) {
        throw new Error("Employee not found or server error");
      }

      const data = await response.json();
      setEmployee(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#e6f4ea] p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800">
          Search Employee
        </h1>

        <div className="flex mb-4">
          <input
            type="number"
            placeholder="Enter Employee ID"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="flex-grow p-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button
            onClick={fetchEmployee}
            className="bg-green-600 text-white px-4 rounded-r-lg hover:bg-green-700"
          >
            Search
          </button>
        </div>

        {error && <p className="text-red-500 text-center">{error}</p>}

        {employee && (
          <div className="mt-4 text-left">
            <p><strong>ID:</strong> {employee.id}</p>
            <p><strong>Name:</strong> {employee.name}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Skill:</strong> {employee.skill}</p>
            <p><strong>Experience:</strong> {employee.experience} years</p>
            <p><strong>Salary:</strong> ${employee.salary}</p>
          </div>
        )}
      </div>
    </div>
  );
}
