import SignIn from '@/pages/auth-pages/SignIn';
import SignUp from '@/pages/auth-pages/SignUp';
import Dashboard from '@/pages/dashboard-pages/Dashboard';
import DashboardHome from '@/pages/dashboard-pages/DashboardHome';
import SiteName from '@/pages/dashboard-pages/SiteName';
import { createBrowserRouter, Navigate, type RouteObject } from 'react-router';

const routes: RouteObject[] = [
	{
		path: '/',
		element: <Navigate to='sign-up' />,
	},
	{
		path: 'sign-up',
		element: <SignUp />,
	},
	{
		path: 'sign-in',
		element: <SignIn />,
	},
	{
		path: '/dashboard',
		element: <Dashboard />,
		children: [
			{
				index: true,
				element: <DashboardHome />,
			},
			{
				path: ':site',
				element: <SiteName />,
			},
		],
	},
];

const router = createBrowserRouter(routes);

export default router;
