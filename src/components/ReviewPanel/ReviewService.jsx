export default function ReviewServices({ services }) {
  
  return (
    <div className="border-t border-[#CED6DE] mt-[15px] pt-[15px]">

      <h3 className="uppercase text-[#8E8E8E] text-[12px] ">
        Plan
      </h3>

      {services.map((service, index) => (
        <div
          key={service.id}
          className={`
            flex items-center justify-between py-[14px]
            ${index !== services.length - 1 ? "border-b border-[#CED6DE]" : ""}
          `}
        >
          {/* Left */}
          <div className="flex items-center gap-[12px]">

            <div className="w-[38px] h-[38px] rounded-[8px] bg-white border border-[#E6EBF0] flex items-center justify-center">

              <img
                src={service.icon}
                alt={service.name}
                className=" object-contain"
              />

            </div>

            <span className="text-[13px] font-semibold text-[#1F1F1F]">
              {service.name}
            </span>

          </div>

          {/* Right */}
          <div className="text-right">

            {service.oldPrice && (
              <p className="text-[11px] text-[#8E8E8E] line-through">
                ${service.oldPrice.toFixed(2)}
              </p>
            )}

            <p className="text-[14px] font-bold text-[#4E2FD2]">
              {service.price === 0
                ? "FREE"
                : `$${service.price.toFixed(2)}`}
            </p>

          </div>
        </div>
      ))}
    </div>
  );
}