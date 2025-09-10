export const myRoutes = {
    get: {
        // users
        verify_account: '/verify-account',
        rest_password: '/reset-password',
        user_profile: '/get-profile',
        partners: {
            get_partners: '/partners/all',
            get_all_partner_staff: '/partners/partners-staff/all'
        },
        // for warehouse
        warehouse: {
            admin_get_warehouse: '/warehouses',
            get_single_warehouse: '/warehouse',
            get_my_own_warehouses: '/warehouses/my/owner',
            get_incomming: '/warehouses/incomming',
            get_outgoing: '/warehouses/outgoing',
            get_my_own_active_warehouses: '/warehouses/my/owner/active'

        },
        orders: {
            admin_get_orders: '/orders',
            // order by id
            order_by_id: '/orders',
            get_my_orders: '/orders/my/owner',
            get_all_order_Items: '/order-item',
            get_my_pending_orders: '/orders/my/owner/pending',
            //GET COME AND GOES ORDERS
            get_all_incomming_to_warehouse: '/orders/incomming/warehouse',
            get_all_outgoint_to_warehouse: '/orders/outgoing/warehouse',
            // get invoice
            get_invoice: '/orders/invoice',
            recent_orders: '/orders/all/recent',
            total_orders: '/orders/total/7d',
            total_revenues:'/orders/revenue/7d',
            avg_deliveries: '/orders/average-delivered/7d',
            // partner
            recent_orders_partner: '/orders/all/recent/partner',
            total_orders_partner: '/orders/total/7d/partner',
            total_revenues_partner:'/orders/revenue/7d/partner',
            avg_deliveries_partner: '/orders/average-delivered/7d/partner'
        },
        //for delivery
        delivery: {
            get_delivery_by_id: '/delivery',
            get_assigned_to_driver: '/delivery/driver/assigned',
            get_all_deliveries: '/deliveries/all',
            get_single_delivery: '/delivery/single',
            get_tracking_cordinates: "/delivery/order/co-ordinates"
        },
        driver: {
            all_drivers: '/drivers/all'
        },
        vehicle: {
            all_vehicles: '/vehicles/all',
            all_vehicle_drivers: '/vehicle/drivers/all'
        },
        pachageType: {
            all_package_types: '/package-types/admin',
            all_active_package_types: '/package-types/active',
            all_active_package_type_order: '/package-type-by-order/pricing-rule'
        },
        pricingPackage: {
            get_all_pricing_package: '/package-pricings'
        },
        user_payments: {
            get_all_user_payment_methods: '/user-payment-methods/get-all',
            payment_providers:'/user-payment-methods/payment-provider',
            user_transactions: '/user-payment-methods/transactions',
            partner_transactions: '/user-payment-methods/partner-transactions'
        },
        admin_payments: {
            get_all_providers: '/admin-payments/providers',
            get_system_settings: '/admin-payments/settings',
            get_user_transactions: '/admin-payments/user-transactions',
            get_admin_transactions_logs: '/admin-payment-methods/transactions/logs'
        },
    },
    // this is post path
    post: {
        user: '/register',
        login: '/login',
        reset_account: '/reset-password',
        reset_with_new_pass: '/reset-with-new-password',
        edit_profile: '/edit-profile',
        logout: '/logout',
        change_profile: '/change-profile',
        update_profile: '/update-profile',
        change_password: '/change-password',
        // for partners
        partners: {
            register_partner: '/partner/register',
            register_staff_partner: '/partner/staff/register',
        },
        warehouse: {
            create: '/warehouses'
        },

        // orders
        orders: {
            create: '/orders',
            //create order_item
            create_order_item: '/order-item',
            pay_order: '/orders/pay'
        },
        // for delivery
        delivery: {
            create: '/delivery',
            save_deliveries_to_driver: '/delivery/driver/save'
        },
        driver: {
            create_driver: '/drivers/add',
            assign_vehicle: '/drivers/vehicle/add',
            status_driver_vehicle: '/drivers/vehicle/status'
        },
        vehicle: {
            create_vehicle: '/vehicles/add'
        },
        sms:{
            send_sms: '/send/sms'
        },
        packageType: {
            create_package_type: '/package-type'
        },
        pricingPackage: {
            create_pricing_package: '/package-pricings'
        },
        user_payments: {
            add_payment_method: '/user-payment-methods/add-payment-method',
            update_payment_method: 'user-payment-methods/update-payment-method'
        },
        admin_payments: {
            create_provider: '/admin-payments/providers/create',
            create_system_setting: '/admin-payments/settings/create'
        }
    },
    // this is put path
    put: {
        // for partners
        partners: {
            update_partner: '/partner/update',
            update_staff_partner: '/partner/staff/update',
        },
        warehouse: {
            update: '/warehouses'
        },
        orders: {
            update: '/orders',
            update_order_status: '/orders/status',
            update_order_item: '/order-item'
        },

        // for delivery
        delivery: {
            update: '/delivery'
        },
        driver: {
            update_driver: '/drivers/update'
        },
        vehicle: {
            update_vehicle: '/vehicles/update'
        },
        packageType: {
            update_package_type: '/package-type'
        },
        pricingPackage: {
            update_pricing_package: '/package-pricings'
        },
        admin_payments: {
            update_provider: '/admin-payments/providers/update',
            update_system_setting: '/admin-payments/settings/update'
        }
    },
    // this is delete path
    delete: {
        warehouse: {
            delete: '/warehouses'
        },
        // fo partner
        partners: {
            delete: '/partner/staff/delete'
        },
        // for orders
        orders: {
            delete: '/orders',
            delete_order_item: '/order-item'
        },
        // for delivery
        delivery: {
            delete: '/delivery'
        },
        driver: {
            delete_driver: '/drivers/delete',
            
        },
        vehicle:{
            delete_vehicle: '/vehicles/delete'
        },
        packageType: '/package-type'
    },

}