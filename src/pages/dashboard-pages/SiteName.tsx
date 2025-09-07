import ContentLayout from '@/layouts/ContentLayout';
import { useParams } from 'react-router';

const SiteName = () => {
	const { site } = useParams<{ site: string }>();
	const siteName = decodeURIComponent(site || '');
	return (
		<ContentLayout title={`${siteName} Dashboard`}>
			<div className='space-y-6'>
				<div className='flex justify-between items-center'>
					<div>
						<h1 className='text-3xl font-bold capitalize'>{siteName} Dashboard</h1>
						<p className='text-muted-foreground'>Overview and analytics for {siteName}</p>
					</div>
				</div>
			</div>
		</ContentLayout>
	);
};

export default SiteName;
