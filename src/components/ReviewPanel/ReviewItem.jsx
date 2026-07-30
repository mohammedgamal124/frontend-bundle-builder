import useBundle from "../../hooks/useBundle";

export default function ReviewItem({ item }) {
  const { dispatch } = useBundle();
  const isDecreaseDisabled = item.quantity === 0;
  return (
    <div className="flex items-center justify-between">



      <div className="flex items-center gap-[12px]">

        <div className="w-[41px] h-[41px] rounded-[6px] border border-[#E6EBF0] bg-white flex items-center justify-center">

          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain"
          />

        </div>

        <span className="text-[13px] font-semibold">
          {item.name}
        </span>

      </div>



      <div className="flex items-center gap-[12px]">

        <div className="flex items-center gap-[12px] rounded ">

          <button
            className={`
                  w-[20px] h-[20px] rounded-[4px] flex items-center justify-center
               ${isDecreaseDisabled
                ? "bg-[#F7F8FA] text-[#C7CCD3] cursor-not-allowed"
                : "bg-white text-[#8E8E8E] hover:bg-gray-50"
              }
                `} disabled={isDecreaseDisabled}
            onClick={() =>
              dispatch({
                type: "DECREMENT_QUANTITY",
                payload: {
                  productId: item.productId || item.id,
                  variantId: item.variantId ?? null,
                },
              })
            }
          >
            -
          </button>

          <span >{item.quantity}</span>

          <button
            className="bg-[#FFFFFF] w-[20px] h-[20px] flex items-center justify-center rounded-[4px] "
            onClick={() =>
              dispatch({
                type: "INCREMENT_QUANTITY",
                payload: {
                  productId: item.productId || item.id,
                  variantId: item.variantId ?? null,
                },
              })
            }
          >
            +
          </button>

        </div>

        <div className="text-right ">

          {item.oldPrice && (
            <p className="text-[10px] text-[#6F7882] line-through">
              ${(item.oldPrice * item.quantity).toFixed(2)}
            </p>
          )}

          <p className="text-[16px] font-bold text-[#4E2FD2]">
            {item.price === 0
              ? "FREE"
              : `$${(item.price * item.quantity).toFixed(2)}`}
          </p>

        </div>

      </div>

    </div>
  );
}