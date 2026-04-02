export default function Input({
  type = "text",
  placeholder = "",
  className = "",
  ...props
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      {...props}
      className={`w-full px-4 py-2 rounded-xl bg-white text-black border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
    />
  );
}
