"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { useApi } from "@/lib/hooks/api-hooks";
import toast from "react-hot-toast";
import { DropdownActions } from "@/components/DropdownActions";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";

export default function PackageTypePage() {
  const { useApiPost, useApiQuery, useApiPut, queryClient, useApiDelete } =
    useApi();
  // State to hold the currently selected partner
  const { isOpen, openModal, closeModal } = useModal();
  const [currentPackagetye, setCurrentPackagetye] =
    useState<PackageType | null>(null);
  // State to hold the name of the customer for the modal title
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Name", accessor: "name", sortable: true },
    { header: "Description", accessor: "description", sortable: true },
    {
      header: "Active",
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
        row: PackageType // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentPackagetye(row);
              openModal();
            }}
            onDelete={() => {
              handleDeletePackageType(row);
            }}
            onView={() => {
              openModal();
              setCurrentPackagetye(row);
            }}
          />
        </div>
      ),
    },
  ];

  // get all packagetype

  const { data: packagetypes } = useApiQuery<PackageType[]>(
    ["package-types"],
    myRoutes.get.pachageType.all_package_types
  );

  const { mutateAsync: deletePackageType } = useApiDelete(
    ["package-types"],
    myRoutes.delete.packageType
  );

  const handleDeletePackageType = (row: PackageType) => {
    AlertService.confirm({
      title: "Delete Package Type",
      html: `Are you sure you want to delete this package type (${row.name})?`,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          toast.loading("Deleting package type...");
          await deletePackageType({ id: row?.id });
          toast.success("Package type deleted successfully.");
          queryClient.invalidateQueries({ queryKey: ["package-types"] });
        } catch (err) {
          console.log(err);
        } finally {
          toast.dismiss();
        }
      }
    });
  };
  const { mutateAsync: savePackageType } = useApiPost(
    ["package-types"],
    myRoutes.post.packageType.create_package_type,{
        onSuccess(data){
            queryClient.invalidateQueries({queryKey: ['package-types']});
            closeModal();
        },
        onError(err){
            AlertService.error(err?.fullMessage || err?.fullMessage || 'there is something went wrong');
        }
    }
  );
  // UPDATE PACKAGE TYPE
  const { mutateAsync: updatePackageType } = useApiPut(
    ["package-types"],
    `${myRoutes.put.packageType.update_package_type}/${currentPackagetye?.id}`,{
        onSuccess(data){
            queryClient.invalidateQueries({queryKey: ['package-types']});
            closeModal();
        },
        onError(err){
            AlertService.error(err?.fullMessage || err?.fullMessage || 'there is something went wrong');
        }
    }
  );
  const handleSubmit = async (value: Omit<PackageType, "id">) => {
    try {
      toast.loading("Saving package type...", { id: "pkType" });
      if (currentPackagetye) {
        await updatePackageType(value);
        toast.success("Package type updated successfully.", { id: "pkType" });
      } else {
        await savePackageType(value);
        toast.success("Package type created successfully.", { id: "pkType" });
      }
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss("pkType");
    }
  };

  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                All Package Type
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openModal();
                  setCurrentPackagetye(null);
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Package type
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={packagetypes ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />

          {/* modal for adding a new partner */}
          {isOpen && (
            <Modal
              isOpen={isOpen}
              onClose={closeModal}
              title={
                currentPackagetye
                  ? "Update Package type"
                  : "Add New Package type"
              }
              size="xxl"
              showCloseButton={true}
              closeOnOutsideClick={true}
            >
              <ReusableForm<Omit<PackageType, "id">>
                fields={[
                  {
                    name: "name",
                    type: "text",
                    label: "Package Type Name",
                    required: true,
                  },
                  {
                    name: "description",
                    type: "text",
                    label: "Description",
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
                  name: currentPackagetye?.name || "",
                  description: currentPackagetye?.description || "",
                  isActive: (currentPackagetye?.isActive as boolean)
                    ? true
                    : false,
                }}
                submitButtonText={
                  currentPackagetye ? "Update Package Type" : "Add Package Type"
                }
              />
            </Modal>
          )}
        </div>
      </div>
    </main>
  );
}
