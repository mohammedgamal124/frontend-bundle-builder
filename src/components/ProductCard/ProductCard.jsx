    import useProduct from "../../hooks/useProudct";

    export default function ProductCard({ product, className = "" }) {
    

      const {
        dispatch,
        currentProduct,
        hasVariants,
        selectedVariant,
        currentQty,
        isSelected,
        isDecreaseDisabled,
      } = useProduct(product);

      return (
        <div
        className={`
          w-full min-w-0 h-full rounded-[10px] p-[11px]
          flex flex-col md:flex-col lg:flex-row items-center lg:items-start
          gap-[19px]
          transition-all
          bg-white
          ${
            isSelected
              ? "border-2 border-[#4E2FD2]  "
              : "border border-[#E6EBF0] "
          }
          ${className}
        `}
        >
    
          <div className="relative flex-shrink-0">
            {currentProduct?.discount && (
              <span className="absolute -top-1 left-0 z-10 inline-block bg-[#4E2FD2] text-white text-[10px] font-semibold px-[5px] py-[1px] rounded-[10px] uppercase">
                Save {currentProduct.discount}%
              </span>
            )}

            <div className="w-[101px] h-[137px] pt-2 flex items-center justify-center">
              <img
                src={currentProduct.image}
                alt={currentProduct?.name}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/101?text=No+Image";
                }}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          
          <div className="flex-1 w-full h-fit flex flex-col justify-between gap-[10px] self-stretch">
            <div>
              <h2 className="text-[#1F1F1F] font-semibold text-[16px] pb-[8px]">
                {currentProduct?.name}
              </h2>
              <p className="font-['Gilroy-Medium'] text-[11px] text-[#8E8E8E] leading-[130%] line-clamp-2">
                <span>{currentProduct?.description} </span>
                <a href="#" className="text-[#4E2FD2] hover:underline">
                  Learn More
                </a>
              </p>
            </div>

           
            {hasVariants && (
              <div className="flex items-center gap-[6px]">
                {currentProduct.variants.map((variant) => {
                  const isSelected = selectedVariant?.id === variant.id;

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: "SET_VARIANT",
                          payload: {
                            productId: currentProduct.id,
                            variantId: variant.id,
                          },
                        })
                      }
                      className={`flex items-center gap-[4px] rounded-[2px] py-[2px] px-[5px] text-[12px] border transition-colors ${
                        isSelected
                          ? "bg-[#1DF0BB0A] border-[#0AA288] text-[#1F1F1F]"
                          : "bg-white border-[#E6EBF0] text-[#8E8E8E]"
                      }`}
                    >
                      {variant.image && (
                        <img
                          src={variant.image}
                          alt={variant.name}
                          className="w-[14px] h-[14px] object-contain"
                        />
                      )}
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            )}

      
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-between w-20 py-[4px]">
                <button
                  type="button"
                  disabled={isDecreaseDisabled}
                  onClick={() =>
                    dispatch({
                      type: "DECREMENT_QUANTITY",
                      payload: {
                        productId: currentProduct.id,
                        variantId: selectedVariant?.id,
                      },
                    })
                  }
                  className={`
                    w-5 h-5 border rounded flex items-center justify-center
                    ${
                      isDecreaseDisabled
                        ? "border-[#E6EBF0] text-[#C7CCD3] bg-[#F7F8FA] cursor-not-allowed"
                        : "border-[#E6EBF0] text-[#8E8E8E] bg-white hover:bg-gray-50"
                    }
                  `}
                >
                  -
                </button>

                <div className="text-sm font-medium">{currentQty}</div>

                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: "INCREMENT_QUANTITY",
                      payload: {
                        productId: currentProduct.id,
                        variantId: selectedVariant?.id,
                      },
                    })
                  }
                  className="w-5 h-5 border border-[#E6EBF0] rounded flex items-center justify-center text-[#8E8E8E]"
                >
                  +
                </button>
              </div>

              <div className="flex flex-col text-right">
                {currentProduct?.oldPrice && (
                  <p className="text-[#D8392B] line-through text-[12px]">
                     ${((currentQty || 1) * currentProduct.oldPrice).toFixed(2)}
                  </p>
                )}
                <p className="text-[#575757] font-semibold">   ${((currentQty || 1) * currentProduct.price).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      );
    }