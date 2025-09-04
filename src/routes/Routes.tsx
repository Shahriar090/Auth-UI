import SignIn from '@/pages/auth-pages/SignIn';
import SignUp from '@/pages/auth-pages/SignUp';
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
];

const router = createBrowserRouter(routes);

export default router;
