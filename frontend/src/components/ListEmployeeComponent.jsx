import React, { useEffect, useState } from "react";
import { ListOfEmployees } from "../utils/ListOfEmployees";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";
import { toast } from "react-toastify";

const ListEmployeeComponent = () => {

const [employees, setEmployees] = useState([]);

useEffect(() => {
  ListOfEmployees()
    .then(res => {
      setEmployees(res.data);
    })
    .catch(err => {
      setError("Failed to load employees");
      console.error(err);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);

const navigator = useNavigate()

const updateEmployee = (id) =>{
  navigator(`/update-employee/${id}`)
}
const deleteEmployee = async (id) => {
  try{
    await axiosClient.delete(`/${id}`)
    setEmployees(p => p.filter(e => e.id !== id))
    toast.success('Employee Deleted Successfully')
  } catch(error){
    toast.error('Cannot delete Employee')
  }
}

  return (
    <div className="text-gray-900">
      {/* Header */}
      <div className="p-4 flex justify-around">
        <h1 className="text-3xl font-semibold">List of Employees</h1>
        <button 
        className="text-white bg-blue-600 py-2 px-3 rounded-2xl hover:bg-blue-500 active:scale-95"
        onClick={()=> navigator('/add-employee')}
        >Add Employee</button>
      </div>

      {/* Table */}
      <div className="px-3 py-4 flex justify-center">
        <table className="w-2/3 bg-white shadow-md rounded text-md shadow-slate-900">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 px-5 text-left">Id</th>
              <th className="p-3 px-5 text-left">First Name</th>
              <th className="p-3 px-5 text-left">Last Name</th>
              <th className="p-3 px-5 text-left">Email</th>
              <th className="p-3 px-5 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(({ id, firstName, lastName, email },idx) => (
              <tr
                key={id}
                className="border-b bg-gray-100 hover:bg-orange-100"
              >
                <td className="p-3 px-5">{idx+1}</td>
                <td className="p-3 px-5">{firstName}</td>
                <td className="p-3 px-5">{lastName}</td>
                <td className="p-3 px-5">{email}</td>

                <td className="p-3 px-5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => updateEmployee(id)}
                    className="bg-blue-500 hover:bg-blue-700 text-white text-sm py-1 px-3 rounded focus:outline-none focus:shadow-outline"
                  >
                    Update
                  </button>

                  <button
                  onClick={() => deleteEmployee(id)}
                    type="button"
                    className="bg-red-500 hover:bg-red-700 text-white text-sm py-1 px-3 rounded focus:outline-none focus:shadow-outline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListEmployeeComponent;
