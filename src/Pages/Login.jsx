import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useForm } from "react-hook-form";
import { Helmet } from 'react-helmet';

// Define the type for form inputs


const Login = () => {
    const { setUser, login, googleLogin } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    // Hook form setup with correct type
    const { register, handleSubmit } = useForm();

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    // Toggle password visibility
    const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

    // Form submission handler
    const onSubmit= (data) => {
        const { email, password } = data;
        login(email, password)
            .then((result) => {
                setUser(result.user);
                toast.success('Log in Successful.', { position: "top-center" });
                navigate(location.state?.from || '/');
            })
            .catch((err) => toast.error(err.message));
    };

    // Google login handler
    const handleGoogleLogin = () => {
        googleLogin()
            .then((result) => {
                setUser(result.user);
                toast.success('Log in Successful.', { position: "top-center" });
                navigate(location.state?.from || '/');
            })
            .catch((err) => setError(err.message));
    };

    return (
        <div className="min-h-screen flex justify-center items-center py-10">
            <Helmet>
            <title>Log in - HonestView</title>
            </Helmet>
            <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg">
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Email Field */}
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            {...register("email", { required: "Email is required" })}
                            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Password Field */}
                    <div className="mb-6 relative">
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            {...register("password", { required: "Password is required" })}
                            className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                            placeholder="Enter your password"
                        />
                        <button
                            type="button"
                            onClick={togglePasswordVisibility}
                            className="absolute right-3 top-[42px] text-gray-500"
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center">
                            <input type="checkbox" className="mr-2" />
                            <span className="text-sm text-gray-700">Remember me</span>
                        </div>
                        <Link
                            to='/forgot-password'
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-200"
                    >
                        Log In
                    </button>
                </form>

                {/* Google Login Button */}
                <button
                    onClick={handleGoogleLogin}
                    className="w-full py-3 mt-4 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-200"
                >
                    Log in with Google
                </button>

                <div className="mt-6 text-center">
                    <span className="text-sm text-gray-700">Don't have an account? </span>
                    <Link to="/register" className="text-sm text-blue-600 hover:text-blue-800">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
