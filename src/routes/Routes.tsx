import SignIn from '@/pages/auth-pages/SignIn';
import SignUp from '@/pages/auth-pages/SignUp';
import Dashboard from '@/pages/dashboard-pages/Dashboard';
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
				path: 'account',
				element: <div>User account</div>,
			},
		],
	},
];

const router = createBrowserRouter(routes);

export default router;
