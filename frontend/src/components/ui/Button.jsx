const VARIANT_CLASSES = {
  primary:
    "bg-[#1F4E3D] text-white border border-[#173C2E] hover:bg-[#173C2E] active:bg-[#112E23] shadow-[0_1px_1px_rgba(29,28,25,0.1)] disabled:bg-[#9FB2AA] disabled:border-[#9FB2AA] disabled:text-white/90 disabled:shadow-none",
  terracotta:
    "bg-[#C2593F] text-white border border-[#A64730] hover:bg-[#A64730] active:bg-[#8E3924] shadow-[0_1px_1px_rgba(29,28,25,0.1)] disabled:bg-[#DCA496] disabled:border-[#DCA496] disabled:shadow-none",
  secondary:
    "bg-[#1D1C19] text-white border border-[#1D1C19] hover:bg-[#33312C] active:bg-[#12110F] shadow-[0_1px_1px_rgba(29,28,25,0.08)] disabled:bg-[#A7A39A] disabled:border-[#A7A39A] disabled:shadow-none",
  outline:
    "bg-white text-[#1D1C19] border border-[#D4CFC3] hover:bg-[#EFECE4]/70 hover:border-[#B9B2A3] active:bg-[#E7E3D9] shadow-[0_1px_1px_rgba(29,28,25,0.03)] disabled:bg-[#F7F5F0] disabled:text-[#9D988E] disabled:border-[#E3DFD5]",
  ghost:
    "bg-transparent text-[#58554E] border border-transparent hover:bg-[#EFECE4] hover:text-[#1D1C19] active:bg-[#E5E0D5] disabled:text-[#A7A39A]",
  destructive:
    "bg-[#FDF2EE] text-[#A64730] border border-[#EFC4B8] hover:bg-[#FBE4DD] hover:border-[#DFA08E] active:bg-[#F7D4CA] disabled:opacity-50",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9.5 px-4 text-sm gap-2",
  lg: "h-10.5 px-5 text-sm gap-2",
};

/**
 * Shared button primitive with earthy variants, consistent heights, and tactile states.
 */
export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4E3D]/35 focus-visible:ring-offset-1 focus-visible:ring-offset-[#F7F5F0] active:translate-y-px disabled:pointer-events-none disabled:active:translate-y-0 whitespace-nowrap select-none ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
