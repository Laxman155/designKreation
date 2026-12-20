import { ArrowRight, Download } from "lucide-react";
import catalogPdf from "../assets/image/Design Kreations Catalogue.pdf";

export default function CatalogCTA() {
  const handleViewCatalog = () => {
    window.open(catalogPdf, "_blank");
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = catalogPdf;
    link.download = "Design-Kreations-Catalog.pdf";
    link.click();
  };

  return (
    <section className="bg-[#0B0B0B] border-t border-white/5 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>

            <p className="text-[#E53935] uppercase tracking-[0.35em] text-xs font-semibold mb-5">
              Company Catalogue
            </p>

            <h2 className="font-serif text-white text-4xl md:text-6xl leading-tight font-light">
              Download our
              <br />
              complete catalogue
            </h2>

            <p className="mt-8 max-w-xl text-gray-400 leading-8 text-[15px]">
              Explore our complete company Catalogue featuring PEB Buildings,
              Prefabricated Structures, Interior Fit-Outs, Civil Works, MEP
              Services, completed projects, technical capabilities and company
              information.
            </p>

          </div>

          {/* Right */}
          <div className="flex flex-col items-start lg:items-end gap-8">

            {/* View Button */}
            <button
              onClick={handleViewCatalog}
              className="group flex items-center gap-4 uppercase tracking-[0.3em] text-[#E53935] text-sm font-semibold hover:gap-6 transition-all duration-300 cursor-pointer"
            >
              View Catalogue

              <ArrowRight
                size={18}
                className="group-hover:translate-x-2 transition-transform duration-300"
              />
            </button>

            {/* Line */}
            <div className="w-52 h-px bg-[#E53935]/30"></div>

            {/* Download Button */}

            <button
              onClick={handleDownload}
              className="border border-white/10 hover:border-[#E53935] bg-[#121212] hover:bg-[#181818] px-8 py-5 transition-all duration-300 flex items-center gap-4 group cursor-pointer"
            >
              <Download
                size={20}
                className="text-[#E53935] group-hover:-translate-y-1 transition-transform"
              />

              <div className="text-left">
                <p className="text-white uppercase tracking-[0.2em] text-xs">
                  Download PDF
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  Company Catalogue
                </p>
              </div>
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}