"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { staffRoleArr} from "@/utils/u_status";
import { useApi } from "@/lib/hooks/api-hooks";
import toast from "react-hot-toast";
import { DropdownActions } from "@/components/DropdownActions";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";

export default function OrderPage() {
  const { useApiPost, useApiQuery, useApiPut, queryClient, useApiDelete } =
    useApi();
  const {
    isOpen: isModalOpen,
    openModal: openPartnerModal,
    closeModal: closePartnerModal,
  } = useModal();
  // State to hold the currently selected partner
  const [currentParner, setCurrentpartner] = useState<PartnerStaffForm | null>(
    null
  );

  // State to hold the name of the customer for the modal title
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Email", accessor: "email", sortable: true },
    { header: "First Name", accessor: "firstName", sortable: true },
    { header: "Last Name", accessor: "lastName", sortable: true },
    { header: "Phone", accessor: "phone", sortable: true },
    {
      header: "Profile",
      accessor: "profilePicture",
      sortable: true,
      render: (value: string) =>
        value ? (
          <img
            src={value}
            alt="Profile"
            className="w-10 h-10 object-cover rounded-full"
          />
        ) : (
          "No profile"
        ),
    },
    {
      header: "Role",
      accessor: "role",
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-600">
          {staffRoleArr.find((type) => type.value === value)?.label || "N/A"}
        </span>
      ),
    },
    {
      header: "Warehouse",
      accessor: "warehouse_name",
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-600">{value ?? "N/A"}</span>
      ),
    },
    {
      header: "Warehouse Address",
      accessor: "warehouse_address",
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-600">{value ?? "N/A"}</span>
      ),
    },
    {
      header: "Status",
      accessor: "isActive",
      sortable: true,
      render: (value: boolean) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            value === true
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {value === true ? "active" : "inactive"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (
        value: number,
        row: PartnerStaffForm // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentpartner(row);
              openPartnerModal();
            }}
            onDelete={() => {
              handleDeleteStaffMember(row);
            }}
          />
        </div>
      ),
    },
  ];

  const {
    data: partners,
    isLoading,
    isError,
  } = useApiQuery<PartnerStaff[]>(
    ["partners"],
    myRoutes.get.partners.get_all_partner_staff
  );
  const { mutateAsync: createPartner } = useApiPost(
    ["partners"],
    myRoutes.post.partners.register_staff_partner,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["partners"] });
        toast.success("Partner created successfully");
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error creating partner"
        );
      },
    }
  );

  const { mutateAsync: UpdatePartner } = useApiPut(
    ["partners"],
    `${myRoutes.put.partners.update_staff_partner}/${currentParner?.id}`,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["partners"] });
        toast.success("Partner updated successfully");
        setCurrentpartner(null);
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error updating partner"
        );
      },
    }
  );
  const handleSubmit = async (data: PartnerStaffForm) => {
    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("phone", data.phone);
      formData.append("role", data.role);
      formData.append("warehouseId", data.warehouseId);
      // If using FormData in browser
if (data.isActive !== undefined) {
  formData.append("isActive", data.isActive.toString()); // Convert to "true"/"false"
}

      if (data.profilePicture) {
        formData.append("profilePicture", data.profilePicture);
      }
      if (currentParner) {
        await UpdatePartner(formData);
      } else {
        await createPartner(formData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const { data: mywarehouses } = useApiQuery<Warehouse[]>(
    ["warehouses"],
    myRoutes.get.warehouse.get_my_own_warehouses
  );
  const { mutateAsync: deletePartner } = useApiDelete(
    ["partners"],
    myRoutes.delete.partners.delete,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["partners"] });
        AlertService.toast("Partner deleted successfully");
      },
      onError: (error) => {
        AlertService.error(
          error.fullMessage || error.message || "Error deleting partner"
        );
      },
    }
  );
  const handleDeleteStaffMember = async (row: PartnerStaffForm) => {
    const result = AlertService.confirm({
      title: "Delete Partner",
      html: `Are you sure you want to delete ${row.firstName} ${row.lastName}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
    });
    if ((await result).isConfirmed) {
      if (row?.id !== undefined && row?.id !== null) {
        await deletePartner({ id: row.id.toString() });
      } else {
        AlertService.error("Invalid staff member ID.");
      }
    }
  };

  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                All Staff Members
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openPartnerModal();
                  setCurrentpartner(null);
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Worker
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={partners ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />
          {/* modal for adding a new partner */}
          <Modal
            isOpen={isModalOpen}
            onClose={closePartnerModal}
            title={currentParner ? "Update Staff" : "Add New Staff"}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            <ReusableForm<PartnerStaffForm>
              fields={[
                {
                  name: "email",
                  type: "email",
                  label: "Email",
                  required: true,
                },
                {
                  name: "firstName",
                  type: "text",
                  label: "First Name",
                  required: true,
                },
                {
                  name: "lastName",
                  type: "text",
                  label: "Last Name",
                  required: true,
                },
                { name: "phone", type: "text", label: "Phone", required: true },
                {
                  name: "profilePicture",
                  type: "file",
                  accept: "image/*",
                  label: "Profile Picture",
                },
                {
                  name: "role",
                  type: "select",
                  label: "Staff Role",
                  options: staffRoleArr,
                  required: true,
                },
                {
                  name: "warehouseId",
                  type: "select",
                  label: "Select Warehouse",
                  options: mywarehouses?.map((warehouse) => {
                    return {
                      label: warehouse.name + " (" + warehouse.city + ")",
                      value: warehouse.id.toString(),
                    };
                  }),
                  colSpan: 2,
                  required: true,
                },
                {
                  label: "Is Active",
                  name: "isActive",
                  type: "checkbox",
                  required: false,
                },
              ]}
              onSubmit={handleSubmit}
              initialValues={{
                email: currentParner?.email || "",
                firstName: currentParner?.firstName || "",
                lastName: currentParner?.lastName || "",
                phone: currentParner?.phone || "",
                profilePicture: currentParner?.profilePicture || "",
                partnerId: currentParner?.partnerId || "",
                warehouseId: currentParner?.warehouseId || "",
                role: currentParner?.role || "DISPATCHER",
                isActive: (currentParner?.isActive) ? true : false,
              }}
              submitButtonText={
                currentParner ? "Update Staff Partner" : "Add Staff Partner"
              }
            />
          </Modal>
        </div>
      </div>
    </main>
  );
}
