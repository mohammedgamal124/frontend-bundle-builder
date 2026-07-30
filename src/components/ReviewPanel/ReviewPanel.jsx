import useBundle from "../../hooks/useBundle";
import ReviewSection from "./ReviewSection";
import ReviewServices from "./ReviewService";
import calculateTotals from "../../utils/calculateTotals";


export default function ReviewPanel() {
  const { state } = useBundle();

  // localStorage
  const handleSaveSystem = () => {
    localStorage.setItem(
      "bundle-system",
      JSON.stringify(state)
    );

    alert("System saved successfully!");
  };



  const summary = state.summary

  const {
    selectedCameras,
    sensors,
    accessories,
    services,
    total,
    oldTotal,
  } = calculateTotals(state);

  return (
    <div className="flex flex-col md:flex-row lg:flex-col justify-between bg-[#EDF4FF] rounded-[10px] px-[20px]">
      <div className="px-5 py-5 ">

        <h2 className="text-[22px] font-semibold">
          Your security system
        </h2>

        <p className="text-[14px] mt-2 mb-5">
          Review your personalized protection system.
        </p>

        <ReviewSection title="Cameras" items={selectedCameras} />

        <ReviewSection title="Sensors" items={sensors} />
        <ReviewSection title="Accessories" items={accessories} />
        <ReviewServices services={services} />

      </div>
      <div className="px-[20px]">
   
        <div className="flex flex-col lg:flex-row  justify-between items-center">
       
          <div className="flex flex-row lg:flex-col gap-3 ">
            <img
              src={summary.badge.image}
              alt={summary.badge.title}
              className="w-[78px] h-[78px]  "
            />

            <div className="sm:hidden md:flex lg:hidden flex-col gap-[8px]">
              <h3 className="font-semibold text-[20px]">
                {summary.badge.title}
              </h3>

              <p className="text-[14px] text-[#5E5E5E] mt-2 mb-3">
                {summary.badge.description}
              </p>
            </div>
          </div>

      
          <div className="flex flex-row justify-between   lg:flex-col items-end ">
            <div className="bg-[#5B3DF5]  rounded-[3px] px-[8px] py-[5px] text-white text-[12px] mb-2">
              {summary.installment.text}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#7C8794] text-[18px] line-through">
                ${oldTotal.toFixed(2)}
              </span>

              <span className="text-[#4E2FD2] text-[24px] font-bold">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

 
        <div className="mt-5 flex flex-col items-center pb-[31px]">
          <p className="text-[#14B8A6] text-[12px] font-semibold text-center">
            Congrats! You're saving ${(oldTotal - total).toFixed(2)} on your security bundle!
          </p>

          <button className="w-full h-[48px] bg-[#5B3DF5] rounded-[4px] text-white mt-3">
            {summary.checkoutText}
          </button>

          <button onClick={handleSaveSystem} className="mt-3 text-[#4E2FD2] underline text-[14px]">
            {summary.saveText}
          </button>
        </div>
      </div>
    </div>
  );
}