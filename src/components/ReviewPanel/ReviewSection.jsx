import ReviewItem from "./ReviewItem";

export default function ReviewSection({
  title,
  items,
}) {
  return (
    <div className="border-t border-[#CED6DE] pt-[15px] mt-[15px]">

      <h3 className="uppercase text-[#8E8E8E] text-[12px]">
        {title}
      </h3>

      <div className="flex flex-col gap-[10px] mt-[12px]">

        {items.length ? (
          items.map((item) => (
            <ReviewItem
              key={`${item.productId || item.id}-${item.variantId ?? "default"}`}
              item={item}
            />
          ))
        ) : (
          <span className="text-[#8E8E8E] text-[12px] italic">
            No {title.toLowerCase()} selected
          </span>
        )}

      </div>
    </div>
  );
}