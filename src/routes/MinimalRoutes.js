import { lazy } from 'react';

// project imports
import LandingPage from 'views/landing';
import DetailPage from 'views/detail-brand';
import UserOrderPage from 'views/user-orders';

import CustomLayout from 'layout/CustomLayout';
import ProtectedRoute from './ProtectedRoute';
import UserProfilePage from 'views/profile';
// ==============================|| AUTHENTICATION ROUTING ||============================== //

const LandingRoutes = {
    path: '/',
    element: <CustomLayout />,
    children: [
        {
            path: '/',
            element: <LandingPage />
        },
        {
            path: '/profile',
            element: <ProtectedRoute component={UserProfilePage} roles={['buyer']} />
        },
        {
            path: '/pesanan-saya',
            element: <ProtectedRoute component={UserOrderPage} roles={['buyer']} />
        },
        {
            path: '/franchise/:slug',
            element: <DetailPage />
        }
    ]
};

export default LandingRoutes;
