import { useEffect } from "react";

function GoogleReviews() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">

        <p className="uppercase tracking-[5px] text-gray-500 mb-4 text-center">
          Client Reviews
        </p>

        <h2 className="text-5xl md:text-6xl font-bold text-center mb-20">
          What Our Clients Say
        </h2>

        <div
          className="elfsight-app-cb9715ed-c412-462b-835f-81f438b571c4"
          data-elfsight-app-lazy
        ></div>

      </div>
    </section>
  );
}

export default GoogleReviews;