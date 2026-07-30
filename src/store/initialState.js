import data from "../data/bundle.json";

export const initialState = {
  currentStep: 1,
  services: data.services,
  summary: data.summary,
  steps: data.steps.map((step) => ({
    ...step,
    products: step.products.map((product) => ({
      ...product,
      selectedVariant: product.variants?.[0]?.id || null,
     
    })),
  })),
};