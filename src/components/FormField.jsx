/**
 * @typedef {Object} FormFieldProps
 * @property {string} label - The label for the input field.
 * @property {string} name - The name attribute for the input field.
 * @property {string} type - The type of the input field (e.g., 'text', 'email', 'password').
 * @property {import('react-hook-form').UseFormRegisterReturn} register - The register object from react-hook-form.
 * @property {string} [error] - Error message to display.
 * @property {string} [placeholder] - Placeholder text for the input.
 * @property {boolean} [isTextArea=false] - Whether the field should be a textarea.
 */

/**
 * Reusable FormField component for React Hook Form.
 * @param {FormFieldProps} props
 */
const FormField = ({ label, name, type, register, error, placeholder, isTextArea = false }) => {
  const inputClasses = `
    mt-1 block w-full px-4 py-2 border rounded-md shadow-sm
    focus:outline-none focus:ring-celana-accent focus:border-celana-accent
    sm:text-sm
    ${error ? 'border-red-500' : 'border-gray-300'}
  `;

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={name}
          name={name}
          rows="4"
          className={inputClasses}
          placeholder={placeholder}
          {...register}
        ></textarea>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          {...register}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default FormField;