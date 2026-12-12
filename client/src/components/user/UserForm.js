import { useEffect, useState } from "react";
import { FaInfoCircle } from "@react-icons/all-files/fa/FaInfoCircle";
import girl from '../../assets/concept.svg'
import { useRegisterMutation, useLoginMutation } from "../../redux/userApi";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/userSlice";

const UserForm = () => {
  const [page, setPage] = useState("login");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  // mutation
  const [register, {error: registerError, isLoading: registerLoading, data:registerData}] = useRegisterMutation();
  const [login, {error: loginError, isLoading: loginLoading, data:loginData}] = useLoginMutation();

  useEffect(() => {
    if(registerData) dispatch(setUser(registerData));
    if(loginData) dispatch(setUser(loginData));

    // reset form
    if(registerData || loginData) {
      setFirstName("");
      setEmail("");
      setPassword("");
    }
  },[loginData, registerData, dispatch])

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(!email || !password) return;

    if (page === "login") {
      await login({ email, password });
    } 
    if (page === "register") {
      await register({ firstName, email, password });
    }
  };

  const handlePage = () => {
    page === "login" ? setPage("register") : setPage("login")
  }

  return (
    <div className="w-full min-h-screen flex justify-center items-center pt-24 p-4 md:p-10 lg:p-12">
      {/* Card Wrapper */}
      <div className="w-full max-w-md md:max-w-4xl flex justify-center items-center">
        {/* Card Container */}
        <div className="w-full px-4 pt-4 pb-8 mb-24 bg-card/70 ring-1 ring-white/10 shadow-card backdrop-blur flex justify-center items-center gap-10 md:pb-24 md:mb-24 md:px-10 md:py-12 lg:px-12 lg:py-16 rounded-2xl">
          {/* Form  */}
          <div className="form-control w-full">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-1">
              {page === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-slate-400 mb-4">
              {page === "login"
                ? "Sign in to keep your watchlist and favorites in sync."
                : "Save movies, shows and people to your lists in seconds."}
            </p>
            {page === "register" && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-slate-300">First name</span>
                </label>
                <input
                  type="text"
                  placeholder="Your first name"
                  className="input input-bordered rounded-xl border-white/10 bg-background focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
                  onChange={(e) => setFirstName(e.target.value)}
                  value={firstName}
                />
              </div>
            )}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-slate-300">Email</span>
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="input input-bordered rounded-xl border-white/10 bg-background focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-slate-300">Password</span>
              </label>
              <input
                type="password"
                placeholder="Your password"
                className="input input-bordered rounded-xl border-white/10 bg-background focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/30"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              <label className="label">
                <button
                  onClick={handlePage}
                  className="label-text-alt text-brand-300 hover:text-brand-200 link link-hover"
                >
                  {page === "login"
                    ? "New to NextWatch? Create an account"
                    : "Already have an account? Sign in"}
                </button>
              </label>
            </div>
            {/* Error Message */}
            {registerError && page === "register" && (
              <div className="alert alert-error shadow-lg p-1 text-sm rounded-md">
                <div>
                  <FaInfoCircle />
                  <span>{registerError?.data?.error}</span>
                </div>
              </div>
            )}
            {loginError && page === "login" && (
              <div className="alert alert-error shadow-lg p-1 text-sm rounded-md">
                <div>
                  <FaInfoCircle />
                  <span>{loginError?.data?.error}</span>
                </div>
              </div>
            )}

            <div className="form-control mt-6">
              {!registerLoading && page === "register" && (
                <button className="btn-brand justify-center" onClick={handleSubmit}>
                  Create account
                </button>
              )}
              {registerLoading && page === "register" && (
                <button className="btn btn-primary loading btn-disabled rounded-xl">
                  Creating account
                </button>
              )}
              {!loginLoading && page === "login" && (
                <button className="btn-brand justify-center" onClick={handleSubmit}>
                  Sign in
                </button>
              )}
              {loginLoading && page === "login" && (
                <button className="btn btn-primary loading btn-disabled rounded-xl">
                  Signing in
                </button>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="hidden md:block">
            <img
              src={girl}
              alt="account"
              className="h-full w-auto object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default UserForm;
