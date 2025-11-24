import { pdf } from "@react-pdf/renderer";
import { toast } from "sonner";
import { createPDFDocument } from "@/utils/pdf";
import { FormData } from "@/types";
import { saveAs } from "file-saver";
import { Packer, Document as DocxDocument, Paragraph, TextRun, HeadingLevel, AlignmentType } from "docx";
import { COMPANY_INFO, SCOPE_ITEMS } from "@/constants";

export const usePdfGeneration = () => {
  const generatePdfPreview = async (formData: FormData) => {
    try {
      const doc = createPDFDocument(formData);
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      return url;
    } catch (error) {
      console.error("Error generating PDF preview:", error);
      toast.error("Failed to generate preview");
      return null;
    }
  };

  const downloadPdf = async (formData: FormData) => {
    try {
      const doc = createPDFDocument(formData);
      const blob = await pdf(doc).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${formData.clientName.replace(/[^a-z0-9]/gi, "_")}_Service_Agreement.pdf`;
      link.click();
      toast.success("PDF downloaded successfully!");
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast.error("Failed to download PDF");
    }
  };

  const downloadDocx = async (formData: FormData) => {
    try {
      const { clientName, clientAddress, clientContactPerson, projectName, totalCost, vatIncluded, includeAMC } = formData;

      const docxChildren = [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: COMPANY_INFO.shortName, bold: true, size: 48, color: "2962FF" })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Engineering Solution Pvt. Ltd.", size: 36 })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
          children: [new TextRun({ text: "SERVICE AGREEMENT", bold: true, size: 56 })],
        }),

        new Paragraph({ text: "1. PARTIES", heading: HeadingLevel.HEADING_1, spacing: { before: 400 } }),
        new Paragraph("This Service Agreement is entered into between:"),
        new Paragraph({
          children: [
            new TextRun({ text: "• Service Provider: ", bold: true }),
            new TextRun(`${COMPANY_INFO.name}, ${COMPANY_INFO.location}`),
          ],
        }),
        new Paragraph({
          children: [
            new TextRun({ text: "• Client: ", bold: true }),
            new TextRun(`${clientName}, ${clientAddress}`),
          ],
        }),
        new Paragraph(`Date: ${new Date().toLocaleDateString("en-GB")}`),

        new Paragraph({ text: "2. PROJECT DETAILS", heading: HeadingLevel.HEADING_1, spacing: { before: 300 } }),
        new Paragraph(`Project Name: ${projectName}`),
        new Paragraph("Scope: Full automation system including CRM, HR, Attendance, Finance, Payroll, and Analytics"),

        new Paragraph({
          text: "3. PROJECT COST & PAYMENT TERMS",
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 300 },
        }),
        new Paragraph(
          `Total Project Cost: NPR ${Number(totalCost).toLocaleString()} ${vatIncluded ? "(including 13% VAT)" : "(excluding VAT)"}`
        ),
        ...(vatIncluded ? [] : [new Paragraph(`VAT (13%): NPR ${(Number(totalCost) * 0.13).toLocaleString()}`)]),
        new Paragraph(
          `Grand Total: NPR ${(Number(totalCost) * (vatIncluded ? 1 : 1.13)).toLocaleString()}`
        ),
        new Paragraph({ text: "Payment Schedule:", spacing: { before: 200 } }),
        new Paragraph("• 40% – Advance payment to initiate project"),
        new Paragraph("• 30% – After core modules completion"),
        new Paragraph("• 30% – After final delivery & training"),

        new Paragraph({ text: "4. SCOPE OF WORK", heading: HeadingLevel.HEADING_1, spacing: { before: 300 } }),
        ...SCOPE_ITEMS.map((item) => new Paragraph(`• ${item}`)),

        new Paragraph({ text: "5. SUPPORT & WARRANTY", heading: HeadingLevel.HEADING_1, spacing: { before: 300 } }),
        new Paragraph("• Full training for staff (online/offline)"),
        new Paragraph("• 2 months free maintenance & bug fixes"),
        ...(includeAMC
          ? [new Paragraph("• Optional Annual Maintenance Contract (AMC): 20% per year")]
          : []),

        new Paragraph({ text: "6. SIGNATURES", heading: HeadingLevel.HEADING_1, spacing: { before: 600 } }),
        new Paragraph("For and on behalf of the Service Provider:"),
        new Paragraph(`Name: ${COMPANY_INFO.directorName}`),
        new Paragraph(`Position: ${COMPANY_INFO.position}`),
        new Paragraph({ text: "_________________________", spacing: { after: 400 } }),
        new Paragraph("Date: _________________"),

        new Paragraph({ spacing: { before: 600 }, children: [new TextRun("For and on behalf of the Client:")] }),
        new Paragraph(`Name: ${clientContactPerson || "_________________________"}`),
        new Paragraph("Position: _________________________"),
        new Paragraph({ text: "_________________________", spacing: { after: 600 } }),
        new Paragraph("Date: _________________"),

        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 800 },
          children: [new TextRun({ text: "Thank You!", size: 48 })],
        }),
      ];

      const doc = new DocxDocument({
        sections: [
          {
            children: docxChildren,
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      saveAs(blob, `${clientName.replace(/[^a-z0-9]/gi, "_")}_Service_Agreement.docx`);
      toast.success("DOCX downloaded successfully!");
    } catch (error) {
      console.error("Error downloading DOCX:", error);
      toast.error("Failed to download DOCX");
    }
  };

  return {
    generatePdfPreview,
    downloadPdf,
    downloadDocx,
  };
};
