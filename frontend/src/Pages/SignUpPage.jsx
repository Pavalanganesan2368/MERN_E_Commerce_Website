import React, { useState } from "react";
import { Link } from "react-router-dom";
import { UserPlus, Mail, Lock, User, ArrowRight, Loader } from "lucide-react";
import { motion } from "framer-motion";
import FormInput from "../Components/FormInput";
import { useUserStore } from "../stores/useUserStore";

const SignUpPage = () => {
  const { signup, loading } = useUserStore();
  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
    confirmPassword: "",
  });

  const submitForm = async (e) => {
    e.preventDefault();
    await signup(form);
    setForm({
      userName: "",
      userEmail: "",
      userPassword: "",
      confirmPassword: "",
    });
  };
  return (
    <div className="flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <motion.div
        className="sm:mx-auto sm:w-full sm:max-w-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="mb-7 text-center text-3xl font-extrabold text-emerald-400">
          Create your account
        </h2>
      </motion.div>

      <motion.div
        className="sm:mx-auto sm:w-full sm:max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="bg-gray-800 py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <form onSubmit={submitForm} className="space-y-6">
            <FormInput
              labelName={"Full Name"}
              formHolder={"userName"}
              form={form}
              setForm={setForm}
              formName={form.userName}
              Icon={User}
              textType="text"
              placeholder="Alice Bob"
            />
            <FormInput
              labelName={"Email"}
              formHolder={"userEmail"}
              form={form}
              setForm={setForm}
              formName={form.userEmail}
              Icon={Mail}
              textType="email"
              placeholder="alicebob@gmail.com"
            />
            <FormInput
              labelName={"Password"}
              formHolder={"userPassword"}
              form={form}
              setForm={setForm}
              formName={form.userPassword}
              Icon={Lock}
              textType="password"
              placeholder="******"
            />
            <FormInput
              labelName={"Confirm Password"}
              formHolder={"confirmPassword"}
              form={form}
              setForm={setForm}
              formName={form.confirmPassword}
              Icon={Lock}
              textType="password"
              placeholder="******"
            />

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-150 ease-in-out disabled:opacity-50"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader
                    className="mr-2 h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                  Loading...
                </>
              ) : (
                <>
                  <UserPlus className="mr-2 h-5 w-5" aria-hidden="true" />
                  Sign Up
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-400">
            Already have an account{" "}
            <Link
              to="/login"
              className="font-medium text-emerald-400 hover:text-emerald-300"
            >
              Login here <ArrowRight className="inline h-4 w-4" />
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default SignUpPage;
