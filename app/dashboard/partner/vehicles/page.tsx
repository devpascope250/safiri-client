"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { vehicleStatuses, VehicleTypes} from "@/utils/u_status";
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
  const [currentVehicle, setCurrentVehicle] = useState<Vehicle | null>(
    null
  );
  // State to hold the name of the customer for the modal title
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    {
      header: "Vehicle Name",
      accessor: "name",
      sortable: true,
    },
    {
      header: "License Plate",
      accessor: "licensePlate",
      sortable: true,
    },
    {
      header: "Vehicle Type",
      accessor: "vehicleType",
      sortable: true,
    },
    {
      header: "Make",
      accessor: "make",
      sortable: true,
    },
    {
      header: "Model",
      accessor: "model",
      sortable: true,
    },
    {
      header: "Year",
      accessor: "year",
      sortable: true,
    },
    {
      header: "Color",
      accessor: "color",
      sortable: true,
    },
    {
      header: "Capacity",
      accessor: "capacity",
      sortable: true,
    },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: VehicleStatus) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full`}
        >
          {
            vehicleStatuses.find((status) => status.value === value)?.label
          }
        </span>
      )
    },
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
        row: Vehicle // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentVehicle(row);
              openPartnerModal();
            }}
            onDelete={() => {
              handleDeleteVehicle(row);
            }}
          />
        </div>
      ),
    },
  ];

  const {
    data: vehicles,
    isLoading,
    isError,
  } = useApiQuery<Vehicle[]>(
    ["vehicles"],
    myRoutes.get.vehicle.all_vehicles
  );
  const { mutateAsync: createVehicle } = useApiPost(
    ["vehicles"],
    myRoutes.post.vehicle.create_vehicle,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["vehicles"] });
        toast.success("Vehicle created successfully");
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error creating partner"
        );
      },
    }
  );

  const { mutateAsync: UpdateVehicle } = useApiPut(
    ["vehicles"],
    `${myRoutes.put.vehicle.update_vehicle}/${currentVehicle?.id}`,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["vehicles"] });
        toast.success("Vehicle updated successfully");
        setCurrentVehicle(null);
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error updating partner"
        );
      },
    }
  );
  const handleSubmit = async (data: vehicleForm) => {
    try {
     
      if (currentVehicle) {
        await UpdateVehicle(data);
      } else {
        await createVehicle(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const { mutateAsync: deletePartner } = useApiDelete(
    ["vehicles"],
    myRoutes.delete.vehicle.delete_vehicle,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["vehicles"] });
        AlertService.toast("Vehicle deleted successfully");
      },
      onError: (error) => {
        AlertService.error(
          error.fullMessage || error.message || "Error deleting partner"
        );
      },
    }
  );
  const handleDeleteVehicle = async (row: Vehicle) => {
    const result = AlertService.confirm({
      title: "Delete Vehicle",
      html: `Are you sure you want to delete ${row.name} ${row.model}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
    });
    if ((await result).isConfirmed) {
      if (row?.id !== undefined && row?.id !== null) {
        await deletePartner({ id: row.id.toString() });
      } else {
        AlertService.error("Invalid Vehicle ID.");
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
                All Vehicles
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openPartnerModal();
                  setCurrentVehicle(null);
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Vehicle
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={vehicles ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />

          {/* modal for adding a new partner */}
          <Modal
            isOpen={isModalOpen}
            onClose={closePartnerModal}
            title={currentVehicle ? "Update Vehicle" : "Add New Vehicle"}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
           
            <ReusableForm<vehicleForm>
              fields={[
                {
                  name:'name',
                  label: "Name Eg: Toyota Corolla",
                  type: "text",
                  required: true,
                  colSpan: 2
                },
                {
                  name:'licensePlate',
                  label: "License Plate",
                  type: "text",
                  required: true
                },
                {
                  name:'vehicleType',
                  type: 'select',
                  options: VehicleTypes,
                  label: "Vehicle Type",
                  required: true
                },
                {
                  name:'make',
                  label: "Make Eg: Toyota",
                  type: "text",
                  required: true
                },
                {
                  name:'model',
                  label: "Model",
                  type: "text",
                  required: true
                },
                {
                  name:'year',
                  label: "Year",
                  type: "number",
                  required: true,
                  min: 1900,
                },
                {
                  name:'color',
                  label: "Color",
                  type: "text",
                  required: false
                },
                {
                  name: 'capacity',
                  label: "Capacity",
                  type: "number",
                  required: true,
                  min: 1
                },
                {
                  name: 'status',
                  label: "Status",
                  type: "select",
                  options: vehicleStatuses,
                  required: true
                },
                {
                  name: 'isActive',
                  label: "Is Active",
                  type: "checkbox",
                  required: false
                },
              ]}
              onSubmit={handleSubmit}
              initialValues={{
                name: currentVehicle?.name || "",
                licensePlate: currentVehicle?.licensePlate || "",
                vehicleType: currentVehicle?.vehicleType || "OTHER",
                make: currentVehicle?.make || "",
                model: currentVehicle?.model || "",
                year: currentVehicle?.year || 0,
                color: currentVehicle?.color || "",
                capacity: currentVehicle?.capacity || 0,
                status: currentVehicle?.status || "AVAILABLE",
                isActive: (currentVehicle?.isActive) ? true : false

              }}
              submitButtonText={
                currentVehicle ? "Update Vehicle" : "Add Vehicle"
              }
            />
          </Modal>
        </div>
      </div>
    </main>
  );
}
