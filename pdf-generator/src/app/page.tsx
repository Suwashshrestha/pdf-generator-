"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Eye, Settings, FileText, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { ContractForm, DEFAULT_FORM_DATA, generatePDF, generateDOCX } from "@/components/service-contract";
import type { ContractFormData } from "@/components/service-contract";

export default function Home() {
  const [formData, setFormData] = useState<ContractFormData>(DEFAULT_FORM_DATA);
  const [previewBlob, setPreviewBlob] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");

  const handleGeneratePreview = async () => {
    try {
      setLoading(true);
      const blob = await generatePDF(formData);
      setPreviewBlob(URL.createObjectURL(blob));
      setActiveTab("preview");
      toast.success("PDF preview generated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate PDF preview");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setLoading(true);
      const blob = await generateDOCX(formData);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${formData.clientName.replace(/[^a-z0-9]/gi, "_")}_Service_Agreement.docx`;
      link.click();
      toast.success("DOCX downloaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to download DOCX");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-6 shadow-2xl">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-400 rounded-lg">
                    <FileText className="w-8 h-8" />
                  </div>
                  <h1 className="text-4xl font-bold">Service Contract Generator</h1>
                </div>
                <p className="text-blue-100 text-lg">Generate professional service agreements in seconds</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab("form")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "form"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Settings className="inline mr-2 w-5 h-5" />
              Configure Contract
            </button>
            <button
              onClick={() => setActiveTab("preview")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === "preview"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
              disabled={!previewBlob}
            >
              <Eye className="inline mr-2 w-5 h-5" />
              Preview PDF
            </button>
          </div>

          {/* Form Tab */}
          {activeTab === "form" && (
            <div className="space-y-8">
              {/* Form Container */}
              <ContractForm formData={formData} setFormData={setFormData} />

              {/* Action Buttons */}
              <div className="flex gap-4 sticky bottom-8 flex-wrap">
                <Button
                  onClick={handleGeneratePreview}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-6 text-lg rounded-lg shadow-lg"
                >
                  <Eye className="mr-2 w-5 h-5" />
                  {loading ? "Generating..." : "Generate Preview"}
                </Button>
                <Button
                  onClick={handleDownloadPDF}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-6 text-lg rounded-lg shadow-lg"
                >
                  <Download className="mr-2 w-5 h-5" />
                  {loading ? "Downloading..." : "Download DOCX"}
                </Button>
              </div>
            </div>
          )}

          {/* Preview Tab */}
          {activeTab === "preview" && previewBlob && (
            <div className="space-y-8">
              <Card className="shadow-2xl border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Eye className="w-6 h-6" />
                    PDF Preview
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="w-full h-[800px] bg-gray-100">
                    <iframe
                      src={previewBlob}
                      width="100%"
                      height="100%"
                      style={{ border: "none", borderRadius: "0 0 8px 8px" }}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4 flex-wrap">
                <Button
                  onClick={() => setActiveTab("form")}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6 text-lg rounded-lg"
                >
                  <ArrowRight className="mr-2 w-5 h-5 rotate-180" />
                  Back to Form
                </Button>
                <Button
                  onClick={handleDownloadPDF}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-6 text-lg rounded-lg"
                >
                  <Download className="mr-2 w-5 h-5" />
                  {loading ? "Downloading..." : "Download PDF"}
                </Button>
              </div>
            </div>
          )}

          {/* Empty State */}
          {activeTab === "preview" && !previewBlob && (
            <div className="flex items-center justify-center py-24">
              <Card className="w-full max-w-md text-center shadow-xl border-0">
                <CardContent className="pt-12 pb-12">
                  <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">No Preview Yet</h3>
                  <p className="text-gray-500 mb-6">
                    Click "Generate Preview" on the Configure tab to see your service agreement.
                  </p>
                  <Button
                    onClick={() => setActiveTab("form")}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
                  >
                    Go to Configuration
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
