import useBundle from "./useBundle";

export default function useProduct(product) {
  const { state, dispatch } = useBundle();

  const currentProduct =
    state.steps
      .flatMap((step) => step.products)
      .find((p) => p.id === product.id) || product;

  const hasVariants =
    currentProduct.variants && currentProduct.variants.length > 0;

  const selectedVariant = hasVariants
    ? currentProduct.variants.find(
        (v) => v.id === currentProduct.selectedVariant
      ) || currentProduct.variants[0]
    : null;

  const currentQty = hasVariants
    ? selectedVariant?.quantity || 0
    : currentProduct.quantity || 0;

  const isSelected = hasVariants
    ? currentProduct.variants.some((v) => v.quantity > 0)
    : currentProduct.quantity > 0;

  const isDecreaseDisabled = currentQty === 0;

  return {
    dispatch,
    currentProduct,
    hasVariants,
    selectedVariant,
    currentQty,
    isSelected,
    isDecreaseDisabled,
  };
}