import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Eye, TrendingDown } from 'lucide-react';
import { FaFacebook, FaGithub, FaGoogle, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router';

const SignIn = () => {
	return (
		<section className='relative w-full h-screen bg-white dark:bg-[var(--color-bg-primary)] flex items-center justify-center'>
			{/* Top right dotted grid */}
			<div
				className='hidden sm:block sm:absolute sm:top-[14%] sm:right-[34%] w-40 h-40 text-[var(--color-light-gray)]'
				style={{
					backgroundSize: '25px 25px',
					backgroundImage: 'radial-gradient(currentColor 2px, transparent 1px)',
				}}
			/>

			{/* Bottom left dotted grid */}
			<div
				className='hidden sm:block sm:absolute sm:bottom-[13%] sm:left-[36%] w-40 h-40 text-[var(--color-light-gray)] bg-[#2D2D3D] rounded-md'
				style={{
					backgroundSize: '25px 25px',
					backgroundImage: 'radial-gradient(currentColor 2px, transparent 1px)',
				}}
			/>
			<div className='w-full z-50 max-w-md rounded-md dark:border-gray-900 shadow p-10 bg-white dark:bg-[var(--color-card-dark-bg)]'>
				{/* upper section */}
				<div className='flex justify-center items-center gap-2'>
					<p className='-rotate-90 text-gray-800 dark:text-[var(--color-light-gray)]'>
						{' '}
						<TrendingDown className='size-10' />{' '}
					</p>
					<h1 className='font-medium text-3xl text-gray-800 dark:text-[var(--color-light-gray)]'>Linkboss</h1>
					<ThemeToggle />
				</div>

				{/* middle section */}
				<div className='pt-5'>
					<div className=''>
						<h3 className='text-gray-800 dark:text-[var(--color-light-gray)] text-2xl font-medium'>
							Welcome To Linkboss! <span>👋🏻</span>
						</h3>
						<p className='text-gray-800 dark:text-[var(--color-dark-gray)]'>
							Please sign in to your account and start the adventure
						</p>
					</div>

					<div className='pt-5 space-y-3'>
						{/* input fields */}
						<label htmlFor='email' className='text-gray-800 dark:text-[var(--color-light-gray)]'>
							Email Or User Name
						</label>
						<Input type='email' placeholder='Enter your email or username' />

						<label htmlFor='email' className='text-gray-800 dark:text-[var(--color-light-gray)]'>
							Password
						</label>
						<div className='relative'>
							<Input type='email' placeholder='**********' />
							<Eye className='absolute top-2 right-2 text-gray-800 dark:text-[var(--color-light-gray)] size-5' />
						</div>
					</div>

					{/* remember me and forget password */}
					<div className='flex justify-between items-center pt-5'>
						<div className='space-x-1'>
							<Checkbox /> <span className='text-gray-800 dark:text-[var(--color-light-gray)]'>Remember Me</span>
						</div>
						<h3 className='text-gray-800 dark:text-[var(--color-light-gray)]'>Forget Password?</h3>
					</div>

					{/* submit button */}
					<div className='pt-5'>
						<Button className='w-full p-6 rounded-md bg-primary dark:bg-[var(--color-light-gray)] text-primary-foreground dark:text-gray-800 font-medium'>
							Login
						</Button>
					</div>

					{/* others options */}
					<div className='pt-5'>
						<h3 className='text-[var(--color-dark-gray)] dark:text-gray-400'>
							New on our platform?{' '}
							<Link to={'/sign-up'}>
								<span className='font-semibold [var(--color-light-gray)]'>Create an account</span>
							</Link>
						</h3>
						<div className='flex items-center my-5'>
							<div className='flex-grow border-t border-gray-400' />
							<span className='mx-4 text-[var(--color-light-gray)] font-medium'>or</span>
							<div className='flex-grow border-t border-[var(--color-dark-gray)]' />
						</div>

						{/* social provider icons */}

						<div className='flex items-center justify-center gap-3'>
							<p>
								<FaFacebook size={20} className='text-blue-800' />
							</p>
							<p>
								<FaTwitter size={20} className='text-blue-600' />
							</p>
							<p>
								<FaGithub size={20} className='text-black' />
							</p>
							<p>
								<FaGoogle size={20} className='text-red-500' />
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default SignIn;
