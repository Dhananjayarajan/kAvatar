import { useState } from 'react';
import signUpImg from '../assets/signupImg.png';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Image */}
      <div className="w-1/2 h-full hidden md:block">
        <img
          src={signUpImg}
          alt="Signup"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Form */}
      <div className="w-full md:w-1/2 h-full bg-gray-50 flex items-center justify-center overflow-y-auto">
        <div className="w-full max-w-md px-6 py-8">
          <h1 className="font-metropolis text-[36px] leading-[150%] tracking-[-1.9%] font-bold text-gray-900 mb-3 text-center">
            Join Us Today
          </h1>

          <p className="font-metropolis text-center text-gray-500 mb-8 text-sm">
            Create your account and start exploring AI-powered avatars in just a
            few steps.
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Single-line inputs */}
            {[
              { label: 'Full Name', name: 'fullName', type: 'text' },
              { label: 'Email', name: 'email', type: 'email' },
              { label: 'Password', name: 'password', type: 'password' },
              {
                label: 'Confirm Password',
                name: 'confirmPassword',
                type: 'password',
              },
            ].map((field) => (
              <div key={field.name} className="w-full flex flex-col">
                <label className="font-metropolis  text-lg tracking-wide text-black mb-1">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-400 focus:border-blue-500 focus:outline-none py-1 placeholder-gray-400"
                />
              </div>
            ))}

            {/* Checkbox */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor="terms"
                className="font-metropolis text-sm text-gray-600"
              >
                Agree to our{' '}
                <span className="text-gray-800 font-medium">
                  Terms of Service
                </span>{' '}
                &{' '}
                <span className="text-gray-800 font-medium">
                  Privacy Policy.
                </span>
              </label>
            </div>

            {/* Buttons */}
            <button
              type="submit"
              className="font-metropolis w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 px-4 rounded-md transition duration-200 mt-6"
            >
              Sign Up
            </button>

            <button
              type="button"
              className="font-metropolis w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-md transition duration-200 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in With Google
            </button>

            <p className="font-metropolis text-center text-gray-600 text-sm pt-4">
              Already have an account?{' '}
              <a
                href="/signin"
                className="font-metropolis text-gray-900 font-semibold hover:underline"
              >
                Sign In
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
