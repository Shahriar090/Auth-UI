import { useSidebar } from '@/hooks/useSidebar';
import { useSite } from '@/hooks/useSite';
import { useStore } from '@/hooks/useStore';
import ContentLayout from '@/layouts/ContentLayout';

function DashboardContent() {
	const sidebar = useStore(useSidebar, (x) => x);
	const siteStore = useStore(useSite, (x) => x);

	if (!sidebar || !siteStore) {
		return (
			<div className='flex items-center justify-center min-h-[200px]'>
				<div className='animate-pulse'>Loading...</div>
			</div>
		);
	}

	return (
		<div className='space-y-6'>
			<div className='flex justify-between items-center'>
				<div>
					<h1 className='text-3xl font-bold'>Main Dashboard</h1>
					<p className='text-muted-foreground'>Welcome to Linkboss - Manage your link building campaigns</p>
				</div>
			</div>
		</div>
	);
}
const DashboardHome = () => {
	return (
		<ContentLayout title='Dashboard'>
			<DashboardContent />
		</ContentLayout>
	);
};

export default DashboardHome;
