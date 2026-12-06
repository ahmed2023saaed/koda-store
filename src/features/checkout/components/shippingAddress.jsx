
const fields = [
  { name: "fullName", label: "Full Name", required: true, placeholder: "Enter your full name" },
  { name: "phone", label: "Phone", required: true, placeholder: "01xxxxxxxxx" },
  { name: "country", label: "Country", required: true, placeholder: "Egypt" },
  { name: "city", label: "City", required: true, placeholder: "Enter your city" },
  { name: "address", label: "Address", required: true, placeholder: "Street, building, apartment" },
  { name: "postalCode", label: "Postal Code", required: false, placeholder: "Optional" },
];

export default function ShippingAddress({ value, onChange, errors = {} }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-5 flex items-center gap-2 text-base font-semibold text-slate-800">
        <span className="text-lg text-violet-600">⌖</span> Shipping Address
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field.name}
            className={field.name === "address" ? "sm:col-span-2" : ""}
          >
            <span className="mb-1.5 block text-xs font-medium text-slate-600">
              {field.label}{field.required ? " *" : ""}
            </span>
            <input
              name={field.name}
              value={value[field.name] || ""}
              onChange={onChange}
              placeholder={field.placeholder}
              required={field.required}
              autoComplete={field.name === "fullName" ? "name" : field.name === "phone" ? "tel" : "off"}
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100 ${
                errors[field.name] ? "border-red-400" : "border-slate-200"
              }`}
            />
            {errors[field.name] && <span className="mt-1 block text-xs text-red-600">{errors[field.name]}</span>}
          </label>
        ))}
      </div>
    </section>
  );
}
