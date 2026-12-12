import api from '../api/axios';

const endpoints = {
    placeOrder: '/orders',
    myOrers: '/orders/my',
    orderById: (id) => `/orders/my/${id}`,
    cancelOrder: (id) => `/orders/my/${id}/cancel`,
};

const handleOrderError = (error, defaultMessage) => {
    const status = error?.response?.status || error?.status || 500;
    // The real server message lives in error.response.data (error.message is axios' generic text)
    const serverMessage = error?.response?.data?.message;
    let message = serverMessage || defaultMessage;

    if (!serverMessage) {
        if (!error?.response) message = 'Network error. Please check your internet connection.';
        if (status === 400) message = 'The request data is invalid, or there is insufficient stock';
        if (status === 401) message = 'Please log in first to continue';
        if (status === 403) message = 'You do not have permission to perform this action';
        if (status === 404) message = 'The requested order does not exist';
    }

    return { success: false, status, message };
};

// axios puts the JSON body in res.data (some backends nest it once more under data)
const bodyOf = (res) => res?.data ?? {};

export const orderServices = {
    placeOrder: async (orderDetails) => {
        try {
            const res = await api.post(endpoints.placeOrder, orderDetails);
            const body = bodyOf(res);
            return {
                success: body.success ?? true,
                status: res.status,
                message: body.message || 'Order placed successfully',
                data: body.order ?? body.data?.order ?? null,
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
            const body = bodyOf(res);
            return {
                success: body.success ?? true,
                status: res.status,
                message: body.message || 'The order has been successfully cancelled',
                data: body.order ?? body.data?.order ?? null,
            };
        } catch (error) {
            return handleOrderError(
                error,
                'This request cannot be cancelled in its current state'
            );
        }
    },

    // props: { params } -> e.g. { params: { page: 2 } }
    getUserOrders: async (props = {}) => {
        try {
            const res = await api.get(endpoints.myOrers, { params: props.params || {} });
            const body = bodyOf(res);
            const orders = Array.isArray(body.orders)
                ? body.orders
                : Array.isArray(body.data?.orders)
                    ? body.data.orders
                    : Array.isArray(body.data)
                        ? body.data
                        : [];

            return {
                success: body.success ?? true,
                status: res.status,
                message: body.message || 'Your requests have been successfully retrieved',
                data: {
                    orders,
                    total: body.total ?? body.totalOrders ?? orders.length,
                    currentPage: body.currentPage ?? 1,
                    totalPages: body.totalPages ?? 1,
                },
            };
        } catch (error) {
            return handleOrderError(error, 'An error occurred while retrieving your list of requests');
        }
    },

    getUserOrderById: async (params) => {
        try {
            const res = await api.get(endpoints.orderById(params.id));
            const body = bodyOf(res);
            return {
                success: body.success ?? true,
                status: res.status,
                message: body.message,
                data: body.order ?? body.data?.order ?? body.data ?? null,
            };
        } catch (error) {
            return handleOrderError(error, 'The requested request could not be found');
        }
    },
};