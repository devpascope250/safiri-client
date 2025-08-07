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
import { geocodeAddress } from "@/utils/directions";
import MapPreview from "@/components/MapPreview";
import { myRoutes } from "@/utils/routes";

export default function OrderPage() {

  const { useApiDelete, useApiPost, useApiPut, useApiQuery, queryClient } = useApi();
  const { isOpen, openModal, closeModal } = useModal();
  const {isOpen: isModalOpen, openModal: openModal2, closeModal: closeModal2 } = useModal();
  // State to hold the order items of the currently viewed order
  const [currentWarehouse, setCurrentWarehouse] = useState<Warehouse | null>(null);
  const [addressCity, setAddressCity] = useState({
    address: currentWarehouse?.address || "",
    city: currentWarehouse?.city || "",
  });
  const [latLon, setLatLon] = useState({
    latitude: currentWarehouse?.latitude || 0,
    longitude: currentWarehouse?.longitude || 0,
  });
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Name", accessor: "name", sortable: true },
    { header: "Address", accessor: "address", sortable: true },
    { header: "City", accessor: "city", sortable: true },
    { header: "Contact Phone", accessor: "contactPhone", sortable: true },
    {
      header: "Latitude",
      accessor: "latitude",
      render: (value: number) => value.toFixed(6), // Format latitude
    },
    {
      header: "Longitude",
      accessor: "longitude",
      render: (value: number) => value.toFixed(6), // Format longitude
    },
    {
      header: "Active",
      accessor: "isActive",
      render: (value: boolean) => (value ? "Yes" : "No"), // Render active status
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (value: number, row: Warehouse) => ( // Ensure row type is Warehouse
        <div className="flex space-x-2">
        <DropdownActions
         onDelete={handleDelete(row.id)}
         onEdit={() => {
          setCurrentWarehouse(row);
          setLatLon({latitude: row.latitude, longitude: row.longitude});
          openModal();
        }}
        />
          
        </div>
      ),
    },
  ];

  //handle delete
  const { mutateAsync: deleteWarehouse } = useApiDelete(['warehouses'], '/warehouses', {
    onSuccess: (data) => {
      queryClient.invalidateQueries({queryKey: ['warehouses']});
      toast.success('Warehouse deleted successfully');
    },
    onError: (error) => {
      toast.error(error.fullMessage || error.fullMessage || 'Error deleting warehouse');
    }
  })
  const handleDelete = (id: number) => async () => {

    try {
      await deleteWarehouse({id: id.toString()});
    } catch (error) {
      console.log(error);
    }
  }
  // update mutations
  const {mutateAsync: updateWarehouse} = useApiPut(['warehouses'], `/warehouses/${currentWarehouse?.id}`,{
    onSuccess: (data) => {
    closeModal();
    setCurrentWarehouse((prev) => null);
      queryClient.invalidateQueries({queryKey: ['warehouses']});
      toast.success('Warehouse updated successfully');
    },
    onError: (error) => {
      toast.error(error.fullMessage || error.fullMessage || 'Error updating warehouse');
    }
  })
  // get warehouses
  const { data: warehouses } = useApiQuery<Warehouse[]>(['warehouses'], myRoutes.get.warehouse.get_my_own_warehouses);

  const {mutateAsync: createWarehouse} = useApiPost(['warehouses'], '/warehouses',{
    onSuccess: (data) => {
    closeModal();
      queryClient.invalidateQueries({queryKey: ['warehouses']});
      toast.success('Warehouse created successfully');
    },
    onError: (error) => {
      toast.error(error.fullMessage || error.fullMessage || 'Error creating warehouse');
    }
  })
  // create new warehouse

  const handleSubmit = async (data: WarehouseForm) => {
    try{
      if(currentWarehouse){
        await updateWarehouse(data);
      }else{
        await createWarehouse(data);
      }
    }catch(err){
      console.log(err);
    }
  }

  const hanldeAddressChange = (value: string, formik: any) => {
    // set address only
    setAddressCity({address: value, city: addressCity.city});
     setTimeout(async () => {
      // submit after 2seconds

    await geocodeAddress(value,addressCity.city).then((data) => {
      setLatLon({latitude: data?.lat ?? 0, longitude: data?.lon ?? 0});
      formik.setFieldValue("latitude", data?.lat ?? 0);
      formik.setFieldValue("longitude", data?.lon ?? 0);
      
    })
  }, 2000);

  }

  const handleCityChange = async (value: string, formik: any) => {
    setAddressCity({address: addressCity.address, city: value});
    // set city only
    setTimeout(async () => {
      // submit after 2seconds

    await geocodeAddress(addressCity.address,value).then((data) => {
       setLatLon({latitude: data?.lat ?? 0, longitude: data?.lon ?? 0});
      formik.setFieldValue("latitude", data?.lat);
      formik.setFieldValue("longitude", data?.lon);
    })
  }, 2000);
    // set the city state
  }
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                All Warehouses
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  setCurrentWarehouse(null);
                  setLatLon({latitude:0,longitude:0})
                  openModal()}}
              >
                <PlusIcon className="w-5"/> New&nbsp;Warehouse
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={warehouses ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />
          <Modal
            isOpen={isOpen}
            onClose={closeModal}
            title={currentWarehouse ? 'Edit Warehouse' : `Add New Warehouse`}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            <ReusableForm<WarehouseForm>
              customButton={ latLon.latitude && latLon.longitude &&<button onClick={() => {
            openModal2()
          }}
          type="button"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer">
            Show Map
          </button>}
            fields={[
              { label: "Name", name: "name", type: "text", required: true },
              { label: "Address", name: "address", type: "text", required: true, onChange(value, formik) {
                hanldeAddressChange(value, formik)
              }, },
              { label: "City", name: "city", type: "text", required: true, onChange(value, formik) {
                handleCityChange(value, formik)
              }, },
              { label: "Contact Phone", name: "contactPhone", type: "text", required: true },
              { label: "Latitude", name: "latitude", type: "number", required: true },
              { label: "Longitude", name: "longitude", type: "number", required: true },
              { label: "Is Active", name: "isActive", type: "checkbox", required: false },
            ]}
            onSubmit={handleSubmit}
            submitButtonText={currentWarehouse ? "Update Warehouse" : "Create Warehouse"}
            initialValues={{
              name: currentWarehouse?.name || "",
              address: currentWarehouse?.address || "",
              city: currentWarehouse?.city || "",
              contactPhone: currentWarehouse?.contactPhone || "",
              latitude: currentWarehouse?.latitude || 0,
              longitude: currentWarehouse?.longitude || 0,
              isActive: (currentWarehouse?.isActive? true: false) // Default value for isActive
            }}
            />
           {/* button to show map */}
         
         
          </Modal>

           {isModalOpen && <Modal
            isOpen={isModalOpen}
            onClose={closeModal2}
            title="Warehouse Map"
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          > <MapPreview lat={latLon.latitude} lng={latLon.longitude} />
          </Modal>}
        </div>
      </div>
    </main>
  );
}