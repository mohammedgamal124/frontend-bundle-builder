export default function calculateTotals(state) {
  const steps = Object.fromEntries(
    state.steps.map((step) => [step.id, step])
  );

// Flatten selected camera variants into review items.
  const cameraStep = steps[1];
  
    const selectedCameras =
      cameraStep?.products.flatMap((product) => {
        if (!product.variants) {
          return product.quantity > 0
            ? [
                {
                  ...product,
                  productId: product.id,
                  variantId: null,
                },
              ]
            : [];
        }
  
        return product.variants
          .filter((variant) => variant.quantity > 0)
          .map((variant) => ({
            id: `${product.id}-${variant.id}`,
            productId: product.id,
            variantId: variant.id,
            name: `${product.name} (${variant.name})`,
            image: variant.image || product.image,
            quantity: variant.quantity,
            price: product.price,
            oldPrice: product.oldPrice,
          }));
      }) || [];
  
      const sensors = steps[3]?.products || [];

      const accessories = steps[4]?.products || [];
    
  
    const services = state.services;
  
   // Calculate pricing for the review summary.
    const cameraTotal = selectedCameras.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  
    const cameraOldTotal = selectedCameras.reduce(
      (total, item) => total + (item.oldPrice || item.price) * item.quantity,
      0
    );
  
    const sensorsTotal = sensors.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  
    const accessoriesTotal = accessories.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  
    const servicesTotal = services.reduce(
      (total, item) => total + item.price,
      0
    );
  
    const servicesOldTotal = services.reduce(
      (total, item) => total + (item.oldPrice || item.price),
      0
    );
  
    const total =
      cameraTotal +
      sensorsTotal +
      accessoriesTotal +
      servicesTotal;
  
    const oldTotal =
      cameraOldTotal +
      sensorsTotal +
      accessoriesTotal +
      servicesOldTotal;
  
    return {
      selectedCameras,
      sensors,
      accessories,
      services,
      total,
      oldTotal,
    };
  }