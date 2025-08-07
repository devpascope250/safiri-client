"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { ReusableForm } from "@/components/ReusableForm";

const countries = [
    { value: "United States", label: "United States" },
    { value: "United Kingdom", label: "United Kingdom" },
    { value: "Canada", label: "Canada" },
    { value: "Australia", label: "Australia" },
    { value: "Germany", label: "Germany" },
    { value: "France", label: "France" },
    { value: "Spain", label: "Spain" },
    { value: "Italy", label: "Italy" },
    { value: "Japan", label: "Japan" },
    { value: "China", label: "China" },
    { value: "India", label: "India" },
    { value: "Brazil", label: "Brazil" },
    { value: "Russia", label: "Russia" },
    { value: "Mexico", label: "Mexico" },
    { value: "South Africa", label: "South Africa" },
    { value: "Argentina", label: "Argentina" },
    { value: "Colombia", label: "Colombia" },
  ]; 
 
const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "User",
    status: "Inactive",
  },
  // ... more users
];

export default function UsersPage() {
  const { isOpen, closeModal, openModal } = useModal();
  const columns = [
  { header: "ID", accessor: "id", sortable: true },
  { header: "Name", accessor: "name", sortable: true },
  { header: "Email", accessor: "email", sortable: true },
  { header: "Role", accessor: "role", sortable: true },
  {
    header: "Status",
    accessor: "status",
    sortable: true,
    render: (value: string) => (
      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
        value === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}>
        {value}
      </span>
    ),
  },
  {
    header: "Actions",
    accessor: "actions",  // Changed from 'id' to 'actions'
    render: (value: number, row: any) => (  // Added row parameter
      <div className="flex space-x-2">
        <button className="text-indigo-600 hover:text-indigo-900">
          Edit
        </button>
        <button className="text-red-600 hover:text-red-900">Delete</button>
      </div>
    ),
  },
];
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Dashboard
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                onClick={openModal}
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer"
              >
                New User
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={users}
            columns={columns}
            pageSize={5}
            searchable
            pagination
          />
      <Modal isOpen={isOpen} onClose={closeModal} size="xxl" title="New User Record">
         <ReusableForm
  fields={[
    { name: 'firstName', label: 'First Name', required: true, colSpan: 1 },
    { name: 'lastName', label: 'Last Name', required: true, colSpan: 1 },
    { name: 'email', label: 'Email', type: 'email', required: true, colSpan: 2 },
    { name: 'phone', label: 'Phone', type: 'number', colSpan: 1 },
    { name: 'country', label: 'Country', type: 'select', options: countries, colSpan: 1 }
  ]}
  initialValues={{ firstName: '', lastName: '', email: '', phone: '', country: '' }}
  onSubmit={(values) => console.log(values)}
  layout="grid-2"
  gridGap="gap-4"
  size="xl"
/>
      </Modal>

         
        </div>
      </div>
    </main>
  );
}
