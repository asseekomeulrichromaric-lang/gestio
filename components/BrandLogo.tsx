type BrandLogoProps = {
  size?: "large" | "compact";
};

export default function BrandLogo({ size = "large" }: BrandLogoProps) {
  const compact = size === "compact";

  return (
    <span
      aria-label="GestiO"
      className={`inline-flex items-center ${compact ? "gap-1 text-[25px]" : "gap-1.5 text-[28px]"} font-normal tracking-[-1.6px]`}
    >
      <svg
        aria-hidden="true"
        className={compact ? "h-[23px] w-[23px]" : "h-[25px] w-[25px]"}
        fill="none"
        viewBox="0 0 28 26"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.2 2.6h17.1c.7 0 1.2.5 1.2 1.2v12.4H4V3.8c0-.7.5-1.2 1.2-1.2Z"
          fill="#143B40"
          stroke="#D8F4EE"
          strokeWidth="1.2"
        />
        <path d="M6.5 4.8h14.4v9.7H6.5z" fill="#E8F7F2" />
        <path
          d="M9.6 11.7c1.4-3 4.2-4.3 7.6-4.1-.1 3.3-2.1 5.7-5.4 5.9 1.5-.9 2.4-2 2.9-3.4-1.7.9-3.3 1.3-5.1 1.6Z"
          fill="#159D82"
        />
        <path
          d="m2.8 18.1 22.4-.1-2.9 3.3H5.6l-2.8-3.2Z"
          fill="#42C4A7"
          stroke="#A1E9D7"
          strokeLinejoin="round"
          strokeWidth=".8"
        />
        <path d="M11 19.1h6" stroke="#0F6259" strokeLinecap="round" strokeWidth=".8" />
      </svg>
      <span className="text-white">
        Gesti<span className="text-[#48c9b0]">O</span>
      </span>
    </span>
  );
}
