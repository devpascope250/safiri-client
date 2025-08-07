"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { DrivereStatuses } from "@/utils/u_status";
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
  const [currentDriver, setCurrentDriver] = useState<DriverForm | null>(null);
  const [currentDriverVehicle, setCurrentDriverVehicle] =
    useState<Driver | null>(null);
  const { isOpen, openModal, closeModal } = useModal();
  const {
    isOpen: AssignModal,
    openModal: openAssignModal,
    closeModal: closeAssignsModal,
  } = useModal();
  // State to hold the name of the customer for the modal title
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Email", accessor: "email", sortable: true },
    { header: "First Name", accessor: "firstName", sortable: true },
    { header: "Last Name", accessor: "lastName", sortable: true },
    { header: "Phone", accessor: "phone", sortable: true },

    {
      header: "License Number",
      accessor: "licenseNumber",
      sortable: true,
    },
    {
      header: "License Expiry",
      accessor: "licenseExpiry",
      sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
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
    // {
    //   header: "Warehouse",
    //   accessor: "warehouse_name",
    //   sortable: true,
    //   render: (value: string) => (
    //     <span className="text-sm text-gray-600">{value ?? "N/A"}</span>
    //   ),
    // },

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
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: DriverStatus) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full`}
        >
          {DrivereStatuses.find((status) => status.value === value)?.label}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (
        value: number,
        row: DriverForm // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentDriver(row);
              openPartnerModal();
            }}
            onDelete={() => {
              handleDeleteDriver(row);
            }}
            onView={() => {
              openModal();
              setCurrentDriverVehicle(row as Driver);
            }}
          />
        </div>
      ),
    },
  ];

  const {
    data: drivers,
    isLoading,
    isError,
  } = useApiQuery<Driver[]>(["drivers"], myRoutes.get.driver.all_drivers);
  const { mutateAsync: createDriver } = useApiPost(
    ["drivers"],
    myRoutes.post.driver.create_driver,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["drivers"] });
        toast.success("Driver created successfully");
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error creating partner"
        );
      },
    }
  );

  const { mutateAsync: UpdateDriver } = useApiPut(
    ["drivers"],
    `${myRoutes.put.driver.update_driver}/${currentDriver?.id}`,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["drivers"] });
        toast.success("Driver updated successfully");
        setCurrentDriver(null);
        closePartnerModal();
      },
      onError: (error) => {
        toast.error(
          error.fullMessage || error.message || "Error updating partner"
        );
      },
    }
  );
  const handleSubmit = async (data: DriverForm) => {
    try {
      const formData = new FormData();
      formData.append("email", data.email);
      formData.append("firstName", data.firstName);
      formData.append("lastName", data.lastName);
      formData.append("phone", data.phone);
      formData.append("status", data.status);
      formData.append("licenseNumber", data.licenseNumber);
      formData.append("licenseExpiry", data.licenseExpiry.toString());
      if (data?.vehicleId) {
        formData.append("vehicleId", data?.vehicleId);
      }
      // If using FormData in browser
      if (data.isActive !== undefined) {
        formData.append("isActive", data.isActive.toString()); // Convert to "true"/"false"
      }

      if (data.profilePicture) {
        formData.append("profilePicture", data.profilePicture);
      }
      if (currentDriver) {
        await UpdateDriver(formData);
      } else {
        await createDriver(formData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const { data: allVehicles } = useApiQuery<Vehicle[]>(
    ["vehicles"],
    myRoutes.get.vehicle.all_vehicles
  );
  const { mutateAsync: deletePartner } = useApiDelete(
    ["drivers"],
    myRoutes.delete.driver.delete_driver,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["drivers"] });
        AlertService.toast("Driver deleted successfully");
      },
      onError: (error) => {
        AlertService.error(
          error.fullMessage || error.message || "Error deleting partner"
        );
      },
    }
  );
  const handleDeleteDriver = async (row: DriverForm) => {
    const result = AlertService.confirm({
      title: "Delete Driver",
      html: `Are you sure you want to delete ${row.firstName} ${row.lastName}?`,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
    });
    if ((await result).isConfirmed) {
      if (row?.id !== undefined && row?.id !== null) {
        await deletePartner({ id: row.id.toString() });
      } else {
        AlertService.error("Invalid Driver member ID.");
      }
    }
  };

  // delete vehicle assigned to user
  const { mutateAsync: changestatusVehicleAssigned } = useApiPost(
    ["drivers"],
    myRoutes.post.driver.status_driver_vehicle,
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["drivers"] });
        AlertService.toast("status changed successfully");
      },
      onError: (error) => {
        AlertService.error(
          error.fullMessage || error.message || "Error changing status"
        );
      },
    }
  );

const handleChangeStatusVehicleAssigned = async (row: Vehicle) => {
  const result = AlertService.confirm({
    title: "Change Status",
    html: `Are you sure you want to change this vehicle (${row.name} ${row.licensePlate}) assigned to ${currentDriverVehicle?.firstName} ${currentDriverVehicle?.lastName}? \n Remember to change status will affect visibility of vehicle assigned to driver`,
    showCancelButton: true,
    confirmButtonText: "Yes, change it!",
    cancelButtonText: "No, cancel!",
  });
  if ((await result).isConfirmed) {
    try {
      toast.loading("Changing status...");
      if (
        row?.assignedVehicleId !== undefined &&
        row?.assignedVehicleId !== null
      ) {
        await changestatusVehicleAssigned({ assignedVehicleId: row?.assignedVehicleId });
        // Update the isActive status of the vehicle in the currentDriverVehicle state
        setCurrentDriverVehicle((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            vehicles: prev.vehicles?.map((vehicle) =>
              vehicle.assignedVehicleId === row.assignedVehicleId
                ? { ...vehicle, isActive: !vehicle.isActive }
                : vehicle
            ),
          };
        });
      } else {
        AlertService.error("Invalid Vehicle ID.");
      }
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss();
    }
  }
};

  const { mutateAsync:assignNewVeh} = useApiPost(['drivers'], myRoutes.post.driver.assign_vehicle, {
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["drivers"] });   
      // get vehicle from response
        if (data) {
          setCurrentDriverVehicle({
            ...currentDriverVehicle!,
            vehicles: [...currentDriverVehicle?.vehicles!, data as Vehicle],
          });
        }
        closeAssignsModal();
      AlertService.toast("Vehicle assigned successfully");
    },
    onError: (error) => {
      AlertService.error(
        error.fullMessage || error.message || "Error assigning vehicle"
      );
    },
  } 
  )
  const handleAssignNewVehicle = async (row: { vehicleId: string }) => {
    try{
      toast.loading("Assigning vehicle...");
      if (currentDriverVehicle?.id !== undefined && currentDriverVehicle?.id !== null) {
      await assignNewVeh({ driverId: currentDriverVehicle?.id, vehicleId: row.vehicleId });
      } else {
        AlertService.error("Invalid Driver member ID.");
      }
    }catch(error){
      console.log(error);
    }finally{
      toast.dismiss();
    }

  };

  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                All Drivers
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openPartnerModal();
                  setCurrentDriver(null);
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Driver
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={drivers ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />

          {/* modal for adding a new partner */}
          {isModalOpen&&<Modal
            isOpen={isModalOpen}
            onClose={closePartnerModal}
            title={currentDriver ? "Update Driver" : "Add New Driver"}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            <ReusableForm<DriverForm>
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
                  name: "licenseNumber",
                  type: "text",
                  label: "License Number",
                  required: true,
                },
                {
                  name: "licenseExpiry",
                  type: "date",
                  label: "License Expiry",
                  required: true,
                },
                {
                  name: "status",
                  type: "select",
                  label: "Select Status",
                  options: DrivereStatuses,
                  required: true,
                },
                {
                  name: "vehicleId",
                  type: "react-select",
                  label: "Select Vehicle",
                  placeholder: "Select Vehicle",
                  options: allVehicles?.map((vehicle) => {
                    return {
                      label: vehicle.name + " (" + vehicle.licensePlate + ")",
                      value: vehicle.id.toString(),
                    };
                  }),
                  isSearchable: true,
                  colSpan: 2,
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
                email: currentDriver?.email || "",
                firstName: currentDriver?.firstName || "",
                lastName: currentDriver?.lastName || "",
                phone: currentDriver?.phone || "",
                profilePicture: currentDriver?.profilePicture || "",
                licenseNumber: currentDriver?.licenseNumber || "",
                licenseExpiry: (currentDriver?.licenseExpiry as Date) || "",
                vehicleId: currentDriver?.vehicleId || "",
                status: currentDriver?.status || "AVAILABLE",
                isActive: (currentDriver?.isActive as boolean) ? true : false,
              }}
              submitButtonText={currentDriver ? "Update Driver" : "Add Driver"}
            />
          </Modal>}

          {currentDriverVehicle && (
            <Modal
              isOpen={isOpen}
              onClose={closeModal}
              title={`Vehicles Assigned To ${currentDriverVehicle?.firstName}`}
              size="xxl"
              showCloseButton={true}
              closeOnOutsideClick={true}
            >
              {currentDriverVehicle?.vehicles?.length === 0 ? (
                <p className="text-gray-600 text-center py-4">
                  {`No Vehicle Assigned to ${currentDriverVehicle.firstName}`}
                </p>
              ) : (
                <div className="max-h-96 overflow-y-auto">
                  <ul className="space-y-4">
                    {currentDriverVehicle?.vehicles?.map((item) => (
                      <li
                        key={item.licensePlate}
                        className="p-4 border border-gray-200 rounded-xl shadow bg-white flex items-center gap-4"
                      >
                        <div className="flex-shrink-0">
                          <img
                            src={
                              currentDriverVehicle.profilePicture ||
                              "/placeholder.png"
                            }
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg border"
                          />
                        </div>
                        <div className="flex-grow">
                          <p className="text-lg font-bold text-gray-800">
                            {item.name}
                          </p>
                          <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-600">
                            <span>
                              <span className="font-medium">Plate:</span>{" "}
                              {item.licensePlate}
                            </span>
                            <span>
                              <span className="font-medium">make:</span>{" "}
                              {item.make}
                            </span>
                            <span>
                              <span className="font-medium">Model:</span>{" "}
                              {item.model}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          {/* <button
                            className="px-4 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700 transition text-sm font-medium cursor-pointer"
                            onClick={() => {}}
                          >
                            Edit
                          </button> */}
                          <button
                            className={`px-4 py-1 rounded ${item?.isActive === true ? 'bg-green-500' : 'bg-red-500'}  text-white ${item?.isActive === true ? 'hover:bg-green-600' : 'hover:bg-red-600'} transition text-sm font-medium cursor-pointer`}
                            onClick={async () => {
                              await handleChangeStatusVehicleAssigned(item as Vehicle);
                            }}
                          >
                            {item?.isActive === true ? 'Active' : "Inactive"}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}{" "}
              <div className="flex justify-end mt-4">
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 cursor-pointer"
                  onClick={() => {
                    openAssignModal();
                  }}
                >
                  Assign New
                </button>
              </div>
            </Modal>
          )}

          {AssignModal && (
            <Modal
              isOpen={AssignModal}
              onClose={closeAssignsModal}
              title={`Assign New Vehicle To ${currentDriverVehicle?.firstName}`}
              size="xxl"
              showCloseButton={true}
              closeOnOutsideClick={true}
            >
              <ReusableForm
                fields={[
                  {
                    name: "vehicleId",
                    label: "Vehicle",
                    type: "react-select",
                    options: allVehicles?.map((item) => ({
                      label:
                        item.name +
                        "( Plate Number: " +
                        item.licensePlate +
                        " )",
                      value: item.id,
                    })),
                    colSpan: 2,
                    required: true,
                  },
                ]}
                initialValues={{
                  vehicleId: "",
                }}
                onSubmit={handleAssignNewVehicle}
                layout="grid-2"
                gridGap="gap-4"
                size="full"
                submitButtonText="Save"
              />
            </Modal>
          )}
        </div>
      </div>
    </main>
  );
}
