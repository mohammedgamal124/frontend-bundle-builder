import AccordionDemo from "../StepAccordion/Accordion";
// import data from "../../data/bundle.json";
import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

import useBundle from "../../hooks/useBundle";

export default function Builder() {
 

  const { state, dispatch } = useBundle()




  return (
    <div className="flex flex-col gap-[13px]">
      <h3 className="md:hidden text-[31.88px] text-center ">Let's get started</h3>
      {state.steps.map((step) => (
        <AccordionDemo
          key={step.id}
          step={step}
          isOpen={state.currentStep === step.id}
          onToggle={() => dispatch({
            type: "SET_CURRENT_STEP",
            payload: step.id,
          })}
        >
          <div className="grid grid-cols-1 md:grid-cols-5 lg:grid-cols-2 gap-[13px]">
            {step.products.map((product, index) => {
              const isLast = index === step.products.length - 1;
              const hasOddProducts = step.products.length % 2 !== 0;

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  className={
                    isLast && hasOddProducts
                      ? "lg:col-span-2 lg:justify-self-center lg:max-w-[339px]"
                      : ""
                  }
                />
              );
            })}
          </div>

          <div className="flex justify-center mt-3">
            <button onClick={() => dispatch({
              type: "SET_CURRENT_STEP",
              payload: step.id + 1,
            })} className="py-[5px] px-[15px] border border-[#4E2FD2] rounded-[7px] max-w-[242px]">
              <p className="font-['Gilroy-SemiBold'] font-normal text-[18px] leading-[24px] text-[#4E2FD2] text-center flex items-center justify-center">
                Next:  {state.steps[step.id]?.title}
              </p>
            </button>
          </div>  
        </AccordionDemo>
      ))}
    </div>
  );
}