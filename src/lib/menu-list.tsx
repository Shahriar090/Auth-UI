import SiteSelector from '@/components/dashboard/SiteSelector';
import ToolsSelector from '@/components/dashboard/ToolsSelector';
import {
	Archive,
	BarChart3,
	BookOpen,
	CreditCard,
	ExternalLink,
	FileText,
	Globe,
	History,
	Key,
	Layers,
	LayoutGrid,
	Link2,
	type LucideIcon,
	Network,
	Plus,
	Search,
	Settings,
	Shield,
	TrendingUp,
	Video,
	Zap,
} from 'lucide-react';
import type React from 'react';

type Submenu = {
	href: string;
	label: string;
	active?: boolean;
	icon: LucideIcon;
};

type Menu = {
	href: string;
	label: string;
	active?: boolean;
	icon: LucideIcon;
	submenus?: Submenu[];
	component?: React.ReactNode; // for rendering components
};

type Group = {
	groupLabel: string;
	menus: Menu[];
};

export function getPrimaryMenuList(_pathname: string): Group[] {
	return [
		{
			groupLabel: '',
			menus: [
				{
					href: '/dashboard',
					label: 'Dashboard',
					icon: LayoutGrid,
				},
				{
					href: '',
					label: 'Go to Site menu',
					icon: Globe,
				},
				{
					href: '/sites',
					label: 'Sites',
					icon: Globe,
				},
				{
					href: '/sites/add',
					label: 'Add Site',
					icon: Plus,
				},
				{
					href: '',
					label: 'Sidebar Selector',
					icon: Plus,
					component: <SiteSelector />,
				},
				{
					href: '',
					label: 'Tools Selector',
					icon: Plus,
					component: <ToolsSelector />,
				},
			],
		},
		{
			groupLabel: '',
			menus: [
				{
					href: '/link-history',
					label: 'Link History',
					icon: History,
				},
				{
					href: '',
					label: 'Account',
					icon: Settings,
					submenus: [
						{
							href: '/account/plans',
							label: 'Active Plans',
							icon: CreditCard,
						},
						{
							href: '/account/password',
							label: 'Change Password',
							icon: Key,
						},
					],
				},
				{
					href: '',
					label: 'Integration',
					icon: Zap,
					submenus: [
						{
							href: '/integration/google-search-console',
							label: 'Google Search Console',
							icon: Search,
						},
						{
							href: '/integration/cms',
							label: 'CMS Integration',
							icon: Settings,
						},
					],
				},
				{
					href: '',
					label: 'Knowledge Base',
					icon: BookOpen,
					submenus: [
						{
							href: '/knowledge-base/video-tutorials',
							label: 'Video Tutorials',
							icon: Video,
						},
						{
							href: '/knowledge-base/usage-guide',
							label: 'Usage Guide',
							icon: FileText,
						},
					],
				},
				{
					href: '/affiliate-program',
					label: 'Affiliate Program',
					icon: TrendingUp,
				},
			],
		},
	];
}

export function getSiteMenuList(_pathname: string, siteName: string): Group[] {
	return [
		{
			groupLabel: '',
			menus: [
				{
					href: '/dashboard',
					label: 'Go to Main menu',
					icon: LayoutGrid,
				},
			],
		},
		{
			groupLabel: siteName,
			menus: [
				{
					href: `/dashboard/${siteName.toLowerCase()}`,
					label: 'Dashboard',
					icon: BarChart3,
				},
			],
		},
		{
			groupLabel: 'Tools',
			menus: [
				{
					href: `/dashboard/${siteName.toLowerCase()}/inbound`,
					label: 'Inbound',
					icon: ExternalLink,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/outbound`,
					label: 'Outbound',
					icon: Link2,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/silo`,
					label: 'Silo',
					icon: Layers,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/archive-silo`,
					label: 'Archive Silo',
					icon: Archive,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/custom-network`,
					label: 'Custom Network',
					icon: Network,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/bulk`,
					label: 'Bulk',
					icon: FileText,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/bulk-2`,
					label: 'Bulk 2.0',
					icon: FileText,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/anchor-manager`,
					label: 'Anchor Manager',
					icon: Shield,
				},
			],
		},
		{
			groupLabel: 'Reports',
			menus: [
				{
					href: `/dashboard/${siteName.toLowerCase()}/reports/site`,
					label: 'Site Report',
					icon: BarChart3,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/reports/links`,
					label: 'Links Report',
					icon: Link2,
				},
				{
					href: `/dashboard/${siteName.toLowerCase()}/reports/visualizer`,
					label: 'Site Visualizer',
					icon: Search,
				},
			],
		},
	];
}

// NEW => Sidebar Components

export function getSidebarComponents() {
	return [
		{
			id: 'siteSelector',
			component: <SiteSelector />,
		},
		{
			id: 'toolsSelector',
			component: <ToolsSelector />,
		},
	];
}

// Legacy function for backward compatibility
export function getMenuList(pathname: string): Group[] {
	return getPrimaryMenuList(pathname);
}
