import React from "react";

const FormInput = ({ labelName, form, formName, Icon, placeholder, textType, setForm, formHolder }) => {
  const formInputs = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    const forms = { ...form, [name] : value };
    setForm(forms);
  }
  return (
    <div>
      <label htmlFor="name" className="block text-sm font-medium text-gray-100">
        {labelName}
      </label>
      <div className="mt-1 relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400" aria-hidden="true" />
        </div>

        <input
          id={formHolder}
          name={formHolder}
          type={textType}
          required
          value={formName}
          onChange={formInputs}
          className="block w-full px-3 py-3 pl-10 bg-gray-700 border border-gray-400 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm"
          placeholder={placeholder}
        />
      </div>
    </div>
  );
};

export default FormInput