import Builder from "../components/Builder/Builder";
import ReviewPanel from "../components/ReviewPanel/ReviewPanel";

export default function Home() {
  return (
    <div className="w-full max-w-[1213px]  mx-auto pt-[49px]  min-h-screen">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-[29px]">

        {/* Builder */}
        <main className="w-full lg:w-[794px] lg:flex-shrink-0">
        
          <Builder />
        </main>

        {/* Review Panel */}
        <aside className="w-full  lg:w-[399px]  lg:top-[49px]">
          <ReviewPanel />
        </aside>

      </div>
    </div>
  );
}