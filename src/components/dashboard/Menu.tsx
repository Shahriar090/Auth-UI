import { useSite } from '@/hooks/useSite';
import { useStore } from '@/hooks/useStore';
import { getPrimaryMenuList, getSiteMenuList } from '@/lib/menu-list';
import { cn } from '@/lib/utils';
import { Ellipsis, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { CollapseMenuButton } from './CollapseMenuButton';

interface MenuProps {
	isOpen: boolean | undefined;
}
const Menu = ({ isOpen }: MenuProps) => {
	const location = useLocation();
	const pathname = location.pathname;
	const siteStore = useStore(useSite, (x) => x);

	// Check if current page is already a site page
	const isCurrentPageSitePage = pathname.startsWith('/dashboard/') && pathname !== '/dashboard';

	// Get the site name from current URL if on a site page
	const currentSiteFromUrl = isCurrentPageSitePage ? pathname.split('/dashboard/')[1]?.split('/')[0] : null;

	// Automatically show site menu when on a site page (only if user hasn't manually navigated)
	// useEffect(() => {
	// 	if (!siteStore) return;

	// 	const { sites, isMainMenu, userManuallyNavigated, setSelectedSite } = siteStore;

	// 	// Don't auto-switch if user has manually navigated
	// 	if (userManuallyNavigated) return;

	// 	// Find the site object for the current site
	// 	const currentSite = currentSiteFromUrl
	// 		? sites.find((site) => site.name.toLowerCase() === currentSiteFromUrl.toLowerCase())
	// 		: null;

	// 	// Only auto-switch to site menu on initial page load for site pages
	// 	if (isCurrentPageSitePage && currentSite && isMainMenu) {
	// 		setSelectedSite(currentSite);
	// 	}
	// }, [isCurrentPageSitePage, currentSiteFromUrl, siteStore]);

	// new useEffect logic
	useEffect(() => {
		if (!siteStore) return;

		const { sites, isMainMenu, setSelectedSite, goToMainMenu } = siteStore;

		if (isCurrentPageSitePage && currentSiteFromUrl) {
			// We're on a site page - ensure we show the correct site menu
			const currentSite = sites.find((site) => site.name.toLowerCase() === currentSiteFromUrl.toLowerCase());

			if (currentSite) {
				// If we're currently showing main menu or wrong site menu, switch to correct site menu
				if (isMainMenu || siteStore.selectedSite?.name.toLowerCase() !== currentSiteFromUrl.toLowerCase()) {
					setSelectedSite(currentSite);
				}
			} else if (!isMainMenu) {
				// Site not found but we're showing site menu - go back to main menu
				goToMainMenu();
			}
		} else {
			// We're not on a site page - ensure we show main menu
			if (!isMainMenu) {
				goToMainMenu();
			}
		}
	}, [pathname, isCurrentPageSitePage, currentSiteFromUrl, siteStore]);

	if (!siteStore) return null;

	const {
		selectedSite,
		sites,
		isMainMenu,
		isTransitioning,
		animationDirection,
		setSelectedSite,
		setIsTransitioning,
		setAnimationDirection,
		goToMainMenu,
	} = siteStore;

	const menuList = isMainMenu ? getPrimaryMenuList(pathname) : getSiteMenuList(pathname, selectedSite?.name || '');

	// Find the site object for the current site
	const currentSite = currentSiteFromUrl
		? sites.find((site) => site.name.toLowerCase() === currentSiteFromUrl.toLowerCase())
		: null;

	const handleDirectSiteMenuClick = () => {
		if (!currentSite) return;

		setAnimationDirection('main-to-site');
		setIsTransitioning(true);

		setTimeout(() => {
			setSelectedSite(currentSite);
		}, 20);

		setTimeout(() => {
			setIsTransitioning(false);
			setAnimationDirection(null);
		}, 350);
	};

	const handleMainMenuClick = () => {
		setAnimationDirection('site-to-main'); // Going from site menu to main menu (slide left)
		setIsTransitioning(true);

		// Switch to main menu immediately for smoother transition
		setTimeout(() => {
			goToMainMenu();
		}, 20);

		// Reset transition state
		setTimeout(() => {
			setIsTransitioning(false);
			setAnimationDirection(null);
		}, 350);
	};
	return (
		<ScrollArea className='[&>div>div[style]]:!block'>
			<div className='relative overflow-hidden h-full'>
				<nav
					className={cn(
						'mt-8 h-full w-full transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] transform will-change-transform',
						// Main to Site: slide right (current content goes right, new content comes from left)
						isTransitioning && animationDirection === 'main-to-site' && 'translate-x-full opacity-0 scale-95',
						// Site to Main: slide left (current content goes left, new content comes from right)
						isTransitioning && animationDirection === 'site-to-main' && '-translate-x-full opacity-0 scale-95',
						!isTransitioning && 'translate-x-0 opacity-100 scale-100',
					)}>
					{/* Site Selection Dropdown - removed for cleaner site menu */}

					<ul
						className={cn(
							'flex flex-col min-h-[calc(100vh-48px-36px-16px-32px)] lg:min-h-[calc(100vh-32px-40px-32px)] items-start space-y-1 px-2 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] transform will-change-transform',
							// Main to Site: slide right (current content goes right, new content comes from left)
							isTransitioning && animationDirection === 'main-to-site' && 'translate-x-full opacity-0 scale-95',
							// Site to Main: slide left (current content goes left, new content comes from right)
							isTransitioning && animationDirection === 'site-to-main' && '-translate-x-full opacity-0 scale-95',
							!isTransitioning && 'translate-x-0 opacity-100 scale-100',
						)}>
						{menuList.map(({ groupLabel, menus }, index) => (
							<li className={cn('w-full', index > 0 ? 'pt-0' : '')} key={groupLabel || `menu-group-${index}`}>
								{(isOpen && groupLabel) || isOpen === undefined ? (
									<p className='text-sm font-medium text-muted-foreground px-4 pb-2 max-w-[248px] truncate'>
										{groupLabel}
									</p>
								) : !isOpen && isOpen !== undefined && groupLabel ? (
									<TooltipProvider>
										<Tooltip delayDuration={100}>
											<TooltipTrigger className='w-full'>
												<div className='w-full flex justify-center items-center'>
													<Ellipsis className='h-5 w-5' />
												</div>
											</TooltipTrigger>
											<TooltipContent side='right'>
												<p>{groupLabel}</p>
											</TooltipContent>
										</Tooltip>
									</TooltipProvider>
								) : (
									<p className='pb-0' />
								)}
								{menus.map(({ href, label, icon: Icon, active, submenus, component }) => {
									if (component) {
										return (
											<div key={label} className='pt-2'>
												{component}
											</div>
										);
									}

									// Handle "Go to Main menu" special case
									if (label === 'Go to Main menu') {
										return (
											<div className='w-full' key={`${href}-${label}`}>
												<TooltipProvider disableHoverableContent>
													<Tooltip delayDuration={100}>
														<TooltipTrigger asChild>
															<Button
																variant='ghost'
																className={cn(
																	'w-full justify-start h-10 mb-1 transition-all duration-200',
																	isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100',
																)}
																onClick={handleMainMenuClick}
																disabled={isTransitioning}>
																<span className={cn(isOpen === false ? '' : 'mr-4')}>
																	<Icon size={18} />
																</span>
																<p
																	className={cn(
																		'max-w-[200px] truncate',
																		isOpen === false ? '-translate-x-96 opacity-0' : 'translate-x-0 opacity-100',
																	)}>
																	{isTransitioning ? 'Loading...' : label}
																</p>
															</Button>
														</TooltipTrigger>
														{isOpen === false && <TooltipContent side='right'>{label}</TooltipContent>}
													</Tooltip>
												</TooltipProvider>
											</div>
										);
									}

									// Handle "Go to Site menu" special case
									if (label === 'Go to Site menu') {
										// Only show this option if current page is site-related
										if (!isCurrentPageSitePage || !currentSite) {
											return null; // Hide the option when not on a site page
										}

										// Show direct navigation to the current site
										return (
											<div className='w-full' key={`${href}-${label}`}>
												<TooltipProvider disableHoverableContent>
													<Tooltip delayDuration={100}>
														<TooltipTrigger asChild>
															<Button
																variant='ghost'
																className={cn(
																	'w-full justify-start h-10 mb-1 transition-all duration-200',
																	isTransitioning ? 'opacity-50 scale-95' : 'opacity-100 scale-100',
																)}
																onClick={handleDirectSiteMenuClick}
																disabled={isTransitioning}>
																<span className={cn(isOpen === false ? '' : 'mr-4')}>
																	<Icon size={18} />
																</span>
																<p
																	className={cn(
																		'max-w-[200px] truncate',
																		isOpen === false ? '-translate-x-96 opacity-0' : 'translate-x-0 opacity-100',
																	)}>
																	{isTransitioning ? 'Loading...' : `Go to ${currentSite.name}`}
																</p>
															</Button>
														</TooltipTrigger>
														{isOpen === false && (
															<TooltipContent side='right'>{`Go to ${currentSite.name}`}</TooltipContent>
														)}
													</Tooltip>
												</TooltipProvider>
											</div>
										);
									}

									return !submenus || submenus.length === 0 ? (
										<div className='w-full' key={`${href}-${label}`}>
											<TooltipProvider disableHoverableContent>
												<Tooltip delayDuration={100}>
													<TooltipTrigger asChild>
														<Button
															variant={
																(active === undefined && pathname.startsWith(href)) || active ? 'secondary' : 'ghost'
															}
															className='w-full justify-start h-10 mb-1'
															asChild>
															<Link to={href}>
																<span className={cn(isOpen === false ? '' : 'mr-4')}>
																	<Icon size={18} />
																</span>
																<p
																	className={cn(
																		'max-w-[200px] truncate',
																		isOpen === false ? '-translate-x-96 opacity-0' : 'translate-x-0 opacity-100',
																	)}>
																	{label}
																</p>
															</Link>
														</Button>
													</TooltipTrigger>
													{isOpen === false && <TooltipContent side='right'>{label}</TooltipContent>}
												</Tooltip>
											</TooltipProvider>
										</div>
									) : (
										<div className='w-full' key={`${href}-${label}-submenu`}>
											<CollapseMenuButton
												icon={Icon}
												label={label}
												active={active === undefined ? pathname.startsWith(href) : active}
												submenus={submenus}
												isOpen={isOpen}
											/>
										</div>
									);
								})}
							</li>
						))}

						{/* Signout button - only show on Primary menu */}
						{isMainMenu && (
							<li className='w-full grow flex items-end'>
								<TooltipProvider disableHoverableContent>
									<Tooltip delayDuration={100}>
										<TooltipTrigger asChild>
											<Button variant='outline' className='w-full justify-center h-10 mt-5'>
												<span className={cn(isOpen === false ? '' : 'mr-4')}>
													<LogOut size={18} />
												</span>
												<p className={cn('whitespace-nowrap', isOpen === false ? 'opacity-0 hidden' : 'opacity-100')}>
													Sign out
												</p>
											</Button>
										</TooltipTrigger>
										{isOpen === false && <TooltipContent side='right'>Sign out</TooltipContent>}
									</Tooltip>
								</TooltipProvider>
							</li>
						)}
					</ul>
				</nav>
			</div>
		</ScrollArea>
	);
};

export default Menu;
