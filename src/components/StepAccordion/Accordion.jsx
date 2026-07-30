import { IoCaretUp, IoCaretDown } from "react-icons/io5";
export default function AccordionDemo({
  step,
  isOpen,
  onToggle,
  children,
}) {

  const selectedCount = step.products.reduce((count, product) => {
    // Variants
    if (product.variants) {
      const hasSelectedVariant = product.variants.some(
        variant => variant.quantity > 0
      );

      return hasSelectedVariant ? count + 1 : count;
    }

  
    return product.quantity > 0 ? count + 1 : count;
  }, 0);

  return (
    <div
      className={` max-w-[1213px] h-full md:max-h-[695px] rounded-md ${isOpen
          ? "bg-[#EDF4FF] h-fit"
          : "bg-white h-[82px]"
        }`}
    >
      
      <button
        onClick={onToggle}
        className="w-full items-center"
      >
        <div className="flex flex-col text-left">
          <p className="text-[12px] font-normal uppercase pl-[15px] pb-[5px] tracking-[1.6px] text-[#8E8E8E]">
            STEP {step.id} OF 4
          </p>

          <div
            className={
              isOpen
                ? "border-t"
                : "border-y border-[#1F1F1F]"
            }
          >
            <div className="flex justify-between items-center px-[15px] pt-[16px] pb-[15px]">
              <div className="flex gap-[8px] py-[2px]">
                 <img className="max-w-[26px] max-h-[26px] object-contain" src={step.icon} alt={step.title}  />
                  <h2 className="text-[22px] font-medium text-[#1A1A1A]">
                {step.title}
              </h2>
              </div>
            

              <div className="flex items-center gap-2">
                {isOpen ? (
                  <span className="text-sm text-[#4E2FD2] ">
                    {selectedCount} selected
                  </span>
                ) : ""}


                <span className="text-xl">
                  {isOpen ? (
                    <IoCaretUp className="text-[#5B3DF5] text-[18px]" />
                  ) : (
                    <IoCaretDown className="text-[#5B3DF5] text-[18px]" />
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
      </button>

      {isOpen && (
        <div className="px-[15px] pb-[20px]">
          {children}
        </div>
      )}
    </div>
  );
}