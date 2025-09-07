import Sidebar from '@/components/dashboard/Sidebar';
import Navbar from '@/components/navbar/Navbar';
import { Outlet } from 'react-router';

const Dashboard = () => {
	return (
		<section>
			<Navbar title='Navbar' />
			<div>
				<Sidebar />
				<Outlet />
			</div>
		</section>
	);
};

export default Dashboard;
