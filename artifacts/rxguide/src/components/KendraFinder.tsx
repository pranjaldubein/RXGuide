import { ChevronLeft, Map, Store } from "lucide-react";
import { useState } from "react";

interface KendraFinderProps {
  onBack: () => void;
}

export function KendraFinder({ onBack }: KendraFinderProps) {
  const [pincode, setPincode] = useState("");

  const results = [
    { name: "Jan Aushadhi Kendra, Andheri West", dist: "0.8 km", status: "Open now", open: true },
    { name: "PMBJP Store, Goregaon East", dist: "1.4 km", status: "Open now", open: true },
    { name: "Jan Aushadhi Kendra, Malad", dist: "2.1 km", status: "Closes at 9pm", open: false },
  ];

  return (
    <div className="bg-white min-h-[calc(100vh-72px)] flex flex-col">
      <div className="px-4 py-3 flex items-center border-b border-gray-100">
        <button 
          data-testid="button-back-kendra"
          onClick={onBack}
          className="p-1 -ml-1 text-[#1B4332] hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        <h2 className="text-[#1B4332] font-bold text-[18px]">Jan Aushadhi Kendras near you</h2>

        <div className="flex gap-2">
          <input
            data-testid="input-pincode"
            type="text"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="flex-1 bg-white border-[1.5px] border-[#1B4332] text-[#1B4332] px-3 py-3 rounded-[8px] focus:outline-none focus:ring-0 placeholder:text-[#6B8099] text-[15px]"
            placeholder="Enter Pincode"
            style={{ boxShadow: pincode ? '0 0 0 3px rgba(29,111,232,0.12)' : 'none' }}
          />
          <button 
            data-testid="button-search-pincode"
            className="bg-[#1B4332] text-white px-5 py-3 rounded-[8px] font-medium"
          >
            Search
          </button>
        </div>

        <div className="bg-[#F0F4F8] rounded-[12px] h-[200px] flex flex-col items-center justify-center border border-gray-200">
          <Map className="text-[#6B8099] w-8 h-8 mb-2 opacity-50" />
          <p className="text-[#6B8099] text-sm italic">Map view — integrate Google Maps API here</p>
        </div>

        <div className="space-y-3">
          {results.map((kendra, index) => (
            <div 
              key={index}
              data-testid={`card-kendra-${index}`}
              className="bg-white border border-gray-200 rounded-[12px] p-4 flex gap-3 items-start"
            >
              <div className="bg-[#F0F4F8] p-2 rounded-full shrink-0">
                <Store className="text-[#1B4332] w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[#1B4332] font-bold text-[15px] mb-1.5 leading-snug">{kendra.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="bg-[#EFF6FF] text-[#1E40AF] px-2.5 py-0.5 rounded-[20px] text-[12px] font-bold">
                    {kendra.dist}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-[20px] text-[12px] font-bold ${
                    kendra.open ? "bg-[#F0FDF4] text-[#14532D]" : "bg-[#FFFBEB] text-[#92400E]"
                  }`}>
                    {kendra.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
