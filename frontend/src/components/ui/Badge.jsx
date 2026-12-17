const TONE_CLASSES = {
  neutral: "bg-[#EFECE4] text-[#4C4942] border-[#DBD6CA]",
  forest: "bg-[#E8F0EC] text-[#173C2E] border-[#BCD1C6]",
  sage: "bg-[#ECF2ED] text-[#3F5946] border-[#C5D6C9]",
  terracotta: "bg-[#FDF2EE] text-[#A64730] border-[#EFC4B8]",
  amber: "bg-[#FEF6E6] text-[#945B0A] border-[#F0D2A2]",
  success: "bg-[#E8F0EC] text-[#173C2E] border-[#BCD1C6]",
  warning: "bg-[#FEF6E6] text-[#945B0A] border-[#F0D2A2]",
  danger: "bg-[#FDF2EE] text-[#A64730] border-[#EFC4B8]",
};

/**
 * Hairline status and classification badge using earthy semantic tones.
 */
export default function Badge({ tone = "neutral", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
