import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Eye, TrendingDown } from 'lucide-react';
import { FaFacebook, FaGithub, FaGoogle, FaTwitter } from 'react-icons/fa';
import { Link } from 'react-router';

const SignUp = () => {
	return (
		<section className='w-full h-screen bg-gray-800 flex items-center justify-center'>
			<div className='relative w-full max-w-lg border rounded-sm border-gray-900 shadow p-10'>
				{/* dotted grids */}
				{/* TODO */}

				{/* upper section */}
				<div className='flex justify-center items-center gap-1'>
					<p className='-rotate-90 text-gray-200'>
						{' '}
						<TrendingDown className='size-10' />{' '}
					</p>
					<h1 className='font-medium text-3xl text-gray-300'>Sneat</h1>
				</div>

				{/* middle section */}
				<div className='pt-5'>
					<div className=''>
						<h3 className='text-gray-300 text-2xl font-medium'>
							Welcome To Sneat! <span>👋🏻</span>
						</h3>
						<p className='text-gray-400'>Please sign in to your account and start the adventure</p>
					</div>
					{/* input fields */}
					<div className='pt-5 space-y-3'>
						<label htmlFor='email' className='text-gray-400'>
							First Name
						</label>
						<Input type='text' placeholder='Enter your first name' />

						<label htmlFor='email' className='text-gray-400'>
							Last Name
						</label>
						<Input type='text' placeholder='Enter your last name' />

						<label htmlFor='email' className='text-gray-400'>
							Email
						</label>
						<Input type='email' placeholder='Enter your email' />

						<label htmlFor='email' className='text-gray-400'>
							Password
						</label>
						<div className='relative'>
							<Input type='email' placeholder='**********' />
							<Eye className='absolute top-2 right-2 text-gray-400 size-5' />
						</div>
					</div>

					{/* remember me and forget password */}
					<div className='flex justify-between items-center pt-5'>
						<div className='space-x-1'>
							<Checkbox /> <span className='text-gray-400'>Remember Me</span>
						</div>
						<h3 className='text-gray-400'>Forget Password?</h3>
					</div>

					{/* submit button */}
					<div className='pt-5'>
						<Button className='w-full p-6 rounded-md bg-gray-300 text-gray-800 font-medium'>Create Account</Button>
					</div>

					{/* others options */}
					<div className='pt-5'>
						<h3 className='text-gray-400'>
							Already have an account?{' '}
							<Link to={'/sign-in'}>
								<span className='font-medium'>Login</span>
							</Link>
						</h3>
						<div className='flex items-center my-5'>
							<div className='flex-grow border-t border-gray-400' />
							<span className='mx-4 text-gray-500 font-medium'>or</span>
							<div className='flex-grow border-t border-gray-400' />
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

export default SignUp;
