"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { userStatuses, userTypes } from "@/utils/u_status";
import { useApi } from "@/lib/hooks/api-hooks";
import toast from "react-hot-toast";
import { DropdownActions } from "@/components/DropdownActions";

export default function OrderPage() {
  const { useApiPost, useApiQuery, useApiPut, queryClient } = useApi();
  const {
    isOpen: isModalOpen,
    openModal: openPartnerModal,
    closeModal: closePartnerModal,
  }: { isOpen: boolean; openModal: () => void; closeModal: () => void } = useModal();
  // State to hold the currently selected partner
  const [currentParner, setCurrentpartner] = useState<Partner | null>(null);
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
      header: "User Type",
      accessor: "userType",
      sortable: true,
      render: (value: string) => (
        <span className="text-sm text-gray-600">
          {userTypes.find((type) => type.value === value)?.label || "N/A"}
        </span>
      ),
    },
    { header: "Name", accessor: "name", sortable: true },
    { header: "Contact Email", accessor: "contactEmail", sortable: true },
    { header: "Contact Phone", accessor: "contactPhone", sortable: true },
    { header: "TIN Number", accessor: "tinNumber", sortable: true },
    {
      header: "Logo",
      accessor: "logoUrl",
      render: (value: string) =>
        value ? (
          <img
            src={value}
            alt="Logo"
            className="w-10 h-10 object-cover rounded-full"
          />
        ) : (
          "No logo"
        ),
    },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: userStatus) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            value === "ACTIVE"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (
        value: number,
        row: Partner // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentpartner(row);
              openPartnerModal();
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
  } = useApiQuery<Partner[]>(["partners"], `/partners/all`);
  const { mutateAsync: createPartner } = useApiPost(
    ["partners"],
    "/partner/register",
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

  const { mutateAsync:UpdatePartner } = useApiPut(['partners'], `/partner/update/${currentParner?.id}`, {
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
    }
  }
  );
  const handleSubmit = async (data: PartnerForm) => {
    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("phone", data.phone);
      if (data.profilePicture) {
        formData.append("profilePicture", data.profilePicture);
      }
      formData.append("userType", data.userType);
      formData.append("name", data.name);
      formData.append("contactEmail", data.contactEmail);
      formData.append("contactPhone", data.contactPhone);
      formData.append("tinNumber", data.tinNumber);
      if (data.logoUrl) {
        formData.append("logoUrl", data.logoUrl);
      }
      formData.append("status", data.status);
      if (currentParner) {
        await UpdatePartner(formData);
      }else{
        await createPartner(formData);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                All Partner Staffs
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openPartnerModal();
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Partner
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={partners?.filter((partner) => partner.userType === "PARTNER_STAFF") ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />

          {/* modal for adding a new partner */}
          <Modal
            isOpen={isModalOpen}
            onClose={closePartnerModal}
            title={currentParner ? "Update Partner" : "Add New Partner"}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            <ReusableForm<PartnerForm>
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
                  name: "userType",
                  type: "select",
                  label: "User Type",
                  options: userTypes,
                  required: true,
                },
                { name: "name", type: "text", label: "Name", required: true },
                { name: "contactEmail", type: "email", label: "Company Email" },
                {
                  name: "contactPhone",
                  type: "text",
                  label: "Company Phone",
                  required: true,
                },
                { name: "tinNumber", type: "text", label: "TIN Number" },
                {
                  name: "logoUrl",
                  type: "file",
                  label: "Logo URL",
                  accept: "image/*",
                },
                {
                  name: "status",
                  type: "select",
                  label: "Status",
                  options: userStatuses,
                  required: true,
                },
              ]}
              onSubmit={handleSubmit}
              initialValues={{
                email: currentParner?.email || "",
                firstName: currentParner?.firstName || "",
                lastName: currentParner?.lastName || "",
                phone: currentParner?.phone || "",
                profilePicture: currentParner?.profilePicture || "",
                userType:
                  currentParner?.userType || ("PARTNER_STAFF" as userType),
                name: currentParner?.name || "",
                contactEmail: currentParner?.contactEmail || "",
                contactPhone: currentParner?.contactPhone || "",
                tinNumber: currentParner?.tinNumber || "",
                logoUrl: currentParner?.logoUrl || "",
                status: currentParner?.status || ("ACTIVE" as userStatus),
              }}
              submitButtonText={
                currentParner ? "Update Partner" : "Add Partner"
              }
            />
          </Modal>
        </div>
      </div>
    </main>
  );
}
