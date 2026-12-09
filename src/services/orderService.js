import api from '../api/axios';

const endpoints = {
    placeOrder: '/orders',
    myOrers: '/orders/my',
    orderById: (id) => `/orders/my/${id}`,
    cancelOrder: (id) => `/orders/my/${id}/cancel`,
};

const handleOrderError = (error, defaultMessage) => {
    const status = error?.status || error?.response?.status || 500;
    const serverMessage = error?.message || error?.response?.data?.message;
    let message = serverMessage || defaultMessage;

    if (!serverMessage) {
        if (status === 400) message = 'The request data is invalid, or there is insufficient stock';
        if (status === 401) message = 'Please log in first to continue';
        if (status === 403) message = 'You do not have permission to perform this action';
        if (status === 404) message = 'The requested order does not exist';
    }

    return {
        success: false,
        status,
        message,
    };
};

export const orderServices = {
    placeOrder: async (orderDetails) => {
        try {
            const res = await api.post(endpoints.placeOrder, orderDetails);
            return {
                success: res?.success ?? true,
                status: 201,
                message: res?.message || "Order placed successfuly",
                data: res?.order || null,
            };
        } catch (error) {
            return handleOrderError(
                error,
                "We couldn't place your order. Please make sure all data are correct"
            );
        }
    },

    cancelOrder: async (id) => {
        try {
            const res = await api.patch(endpoints.cancelOrder(id));
            return {
                success: res?.success ?? true,
                status: 200,
                message: res?.message || 'The order has been successfully cancelled',
                data: res?.order || null,
            };
        } catch (error) {
            return handleOrderError(
                error,
                'This request cannot be cancelled in its current state'
            );
        }
    },

    getUserOrders: async (props = {}) => {
        try {
            const res = await api.get(endpoints.myOrers, {
                params: props.params || {},
                headers: {
                    Authorization: `Bearer ${props.token}`,
                },
            });
            return {
                success: res?.success ?? true,
                status: 200,
                message: res?.message || 'Your requests have been successfully retrieved',
                data: {
                    orders: Array.isArray(res?.orders) ? res?.orders : [],
                    total: res?.total ?? 0,
                    currentPage: res?.currentPage ?? 1,
                    totalPages: res?.totalPages ?? 1,
                },
            };
        } catch (error) {
            return handleOrderError(error, 'An error occurred while retrieving your list of requests');
        }
    },

    getUserOrderById: async (params) => {
        try {
            const res = await api.get(endpoints.orderById(params.id), {
                headers: {
                    Authorization: `Bearer ${params.token}`,
                },
            });
            return {
                success: res?.success ?? true,
                status: 200,
                message: res?.message,
                data: res?.order || null,
            };
        } catch (error) {
            return handleOrderError(error, 'The requested request could not be found');
        }
    },
}