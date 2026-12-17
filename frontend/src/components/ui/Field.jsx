/**
 * Shared form label and input controls with warm stone borders and forest focus rings.
 */
export function FieldLabel({ htmlFor, children, className = "" }) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-xs font-semibold text-[#4C4942] tracking-wide mb-1.5 ${className}`}
    >
      {children}
    </label>
  );
}

const controlBase =
  "w-full h-10 px-3 rounded-md bg-white border border-[#D4CFC3] text-sm text-[#1D1C19] placeholder:text-[#9D988E] transition-colors duration-150 hover:border-[#B7B0A2] focus:outline-none focus:border-[#1F4E3D] focus:ring-2 focus:ring-[#1F4E3D]/15 disabled:bg-[#F7F5F0] disabled:text-[#7B776E]";

export function TextInput({ className = "", ...props }) {
  return <input className={`${controlBase} ${className}`} {...props} />;
}

export function SelectInput({ className = "", children, ...props }) {
  return (
    <select className={`${controlBase} pr-8 ${className}`} {...props}>
      {children}
    </select>
  );
}
