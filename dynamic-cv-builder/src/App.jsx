import React, { useState, useRef } from "react";
import CVForm from "./components/CVForm";
import CVPreview from "./components/CVPreview";
import { emptyCVData, sampleCVData } from "./data";
import { Download, FileText, RotateCcw } from "lucide-react";
import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

export default function App() {
  const [data, setData] = useState(emptyCVData);
  const printRef = useRef(null);

  const handleExportPDF = async () => {
    if (!printRef.current) return;
    
    try {
      const element = printRef.current;
      
      // HTML-to-image uses SVG foreignObject which natively supports all CSS,
      // bypassing html2canvas's failure to parse oklch color functions.
      const dataUrl = await toPng(element, { 
        quality: 1, 
        pixelRatio: 2,
        backgroundColor: '#ffffff'
      });
      
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "letter",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const imgProps = pdf.getImageProperties(dataUrl);
      const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      let position = 0;
      pdf.addImage(dataUrl, "PNG", 0, position, pdfWidth, imgHeight);
      
      let heightLeft = imgHeight - pdfHeight;
      
      // Handle multi-page spilling
      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, "PNG", 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      
      const fileName = data.personalInfo.fullName 
        ? `${data.personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf` 
        : "Resume.pdf";
        
      pdf.save(fileName);
    } catch (error) {
      console.error("Failed to generate PDF", error);
      alert("There was an issue exporting the PDF. Please check the console for details.");
    }
  };

  const loadSampleData = () => {
    setData(sampleCVData);
  };

  const clearData = () => {
    setData(emptyCVData);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans selection:bg-gray-900 selection:text-white">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between shadow-sm gap-4 sm:gap-0">
        <div className="flex items-center space-x-2">
          <FileText className="w-6 h-6 text-gray-900" />
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Dynamic CV Builder</h1>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            onClick={clearData}
            className="flex items-center px-3 sm:px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            <RotateCcw size={16} className="mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Clear</span>
          </button>
          <button
            onClick={loadSampleData}
            className="flex items-center px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Load Sample
          </button>
          <button
            onClick={handleExportPDF}
            className="flex items-center px-4 sm:px-5 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-black transition-colors shadow-sm"
          >
            <Download size={16} className="mr-1 sm:mr-2" />
            Export PDF
          </button>
        </div>
      </header>

      {/* MAIN CONTENT SPLIT */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {/* LEFT COLUMN: Data Entry Form */}
        <section className="w-full lg:w-[45%] h-full overflow-y-auto bg-gray-50/50 p-4 sm:p-6 lg:p-8 border-b lg:border-r border-gray-200 custom-scrollbar">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Your Identity</h2>
              <p className="text-sm text-gray-500 mt-1">Fill out the details below to generate your professional CV instantly.</p>
            </div>
            <CVForm data={data} onChange={setData} />
          </div>
        </section>

        {/* RIGHT COLUMN: Live Visual Preview */}
        <section className="w-full lg:w-[55%] h-full overflow-y-auto overflow-x-auto bg-gray-300 p-4 sm:p-6 lg:p-10 flex items-start justify-center pattern-bg">
          <div className="w-full max-w-4xl flex items-center justify-center lg:sticky lg:top-0 transform origin-top lg:scale-100 transition-transform">
             <CVPreview ref={printRef} data={data} />
          </div>
        </section>
      </main>
    </div>
  );
}
