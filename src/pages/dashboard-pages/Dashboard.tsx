import Navbar from '@/components/navbar/Navbar';
import { Outlet } from 'react-router';

const Dashboard = () => {
	return (
		<section>
			<Navbar title='Navbar' />
			<div>
				<h1>sidebar</h1>
				<Outlet />
			</div>
		</section>
	);
};

export default Dashboard;
