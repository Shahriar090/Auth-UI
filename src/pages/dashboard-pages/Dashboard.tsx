import Sidebar from '@/components/dashboard/Sidebar';
import Footer from '@/components/footer/Footer';
import { useSidebar } from '@/hooks/useSidebar';
import { useStore } from '@/hooks/useStore';
import { cn } from '@/lib/utils';
import { Outlet } from 'react-router';

const Dashboard = () => {
	const sidebar = useStore(useSidebar, (x) => x);
	if (!sidebar) return null;
	const { getOpenState } = sidebar;

	return (
		<>
			<Sidebar />
			<main
				className={cn(
					'min-h-[calc(100vh_-_56px)] bg-zinc-50 dark:bg-zinc-900 transition-[margin-left] ease-in-out duration-300',
					!getOpenState() ? 'lg:ml-[90px]' : 'lg:ml-72',
				)}>
				<Outlet />
			</main>
			<footer
				className={cn(
					'transition-[margin-left] ease-in-out duration-300',
					!getOpenState() ? 'lg:ml-[90px]' : 'lg:ml-72',
				)}>
				<Footer />
			</footer>
		</>
	);
};

export default Dashboard;
