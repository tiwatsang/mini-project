
export default function TextField({
    id,
    label,
    type,
    name,
    value,
    placeholder,
    error,
    onChange,
    required = false,
  }) {
    return (
      <div className="mb-8">
  
        <label
          htmlFor={id}
          className="block text-xl font-bold mb-4"
        >
          {label}
          {required && <span className="text-red-500"> *</span>}
        </label>
  
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          className={`w-full px-5 py-4 border rounded-xl text-lg outline-none focus:ring-2 focus:ring-purple-200 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
        />
  
        {error && (
          <p className="text-red-500 text-sm mt-2">
            {error}
          </p>
        )}
  
      </div>
    );
  }
  