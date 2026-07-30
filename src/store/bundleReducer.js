export default function bundleReducer(state, action) {
    switch (action.type) {
      case "SET_CURRENT_STEP":
        return { ...state, currentStep: action.payload };
  
      // Switch the active variant without changing any quantities.
      case "SET_VARIANT":
        return {
          ...state,
          steps: state.steps.map((step) => ({
            ...step,
            products: step.products.map((product) =>
              product.id === action.payload.productId
                ? { ...product, selectedVariant: action.payload.variantId }
                : product
            ),
          })),
        };
  
  // Products with variants store quantity per variant.
      case "INCREMENT_QUANTITY":
        return {
          ...state,
          steps: state.steps.map((step) => ({
            ...step,
            products: step.products.map((product) => {
              if (product.id !== action.payload.productId) return product;
  
            
              if (!product.variants || product.variants.length === 0) {
                return { ...product, quantity: (product.quantity || 0) + 1 };
              }
  
            
              return {
                ...product,
                variants: product.variants.map((v) =>
                  v.id === action.payload.variantId
                    ? { ...v, quantity: (v.quantity || 0) + 1 }
                    : v
                ),
              };
            }),
          })),
        };
  
   
      case "DECREMENT_QUANTITY":
        return {
          ...state,
          steps: state.steps.map((step) => ({
            ...step,
            products: step.products.map((product) => {
              if (product.id !== action.payload.productId) return product;
  
              if (!product.variants || product.variants.length === 0) {
                return {
                  ...product,
                  quantity: Math.max(0, (product.quantity || 0) - 1),
                };
              }
  
              return {
                ...product,
                variants: product.variants.map((v) =>
                  v.id === action.payload.variantId
                    ? { ...v, quantity: Math.max(0, (v.quantity || 0) - 1) }
                    : v
                ),
              };
            }),
          })),
        };
  
      
      case "LOAD_SAVED_SYSTEM":
        return action.payload;
  
      default:
        return state;
    }
  }