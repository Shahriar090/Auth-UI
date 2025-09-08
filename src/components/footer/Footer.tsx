import { Link } from 'react-router';

const Footer = () => {
	return (
		<div className='z-20 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60'>
			<div className='mx-4 md:mx-8 flex flex-col items-center py-6 space-y-4 text-center'>
				<div className='flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs md:text-sm text-muted-foreground'>
					<Link
						to='/terms-and-conditions'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-foreground transition-colors underline underline-offset-4'>
						Terms and Conditions
					</Link>
					<Link
						to='/privacy-policy'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-foreground transition-colors underline underline-offset-4'>
						Privacy Policy
					</Link>
					<Link
						to='/cookie-policy'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-foreground transition-colors underline underline-offset-4'>
						Cookie Policy
					</Link>
					<Link
						to='/contact'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-foreground transition-colors underline underline-offset-4'>
						Contact Us
					</Link>
					<Link
						to='/support'
						target='_blank'
						rel='noopener noreferrer'
						className='hover:text-foreground transition-colors underline underline-offset-4'>
						Support
					</Link>
				</div>

				<div className='text-xs md:text-sm text-muted-foreground'>
					© {new Date().getFullYear()} LinkBoss. All rights reserved.
				</div>
			</div>
		</div>
	);
};

export default Footer;
