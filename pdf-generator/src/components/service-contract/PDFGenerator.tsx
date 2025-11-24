"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";
import { ContractFormData } from "./types";
import { Packer, Document as DocxDocument, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from "docx";

const pdfStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    lineHeight: 1.5,
    backgroundColor: "#fff",
    fontFamily: "Helvetica",
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
    paddingBottom: 20,
    borderBottom: "3px solid #2962FF",
  },
  companyName: {
    fontSize: 28,
    color: "#2962FF",
    fontWeight: "bold",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 11,
    color: "#666",
    textAlign: "center",
    marginBottom: 15,
  },
  documentTitle: {
    fontSize: 26,
    color: "#1a237e",
    textAlign: "center",
    fontWeight: "bold",
    letterSpacing: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 12,
    paddingBottom: 8,
    borderBottom: "2px solid #2962FF",
  },
  sectionNumber: {
    fontSize: 16,
    color: "#2962FF",
    fontWeight: "bold",
    marginRight: 8,
    width: 25,
  },
  sectionTitle: {
    fontSize: 14,
    color: "#1a237e",
    fontWeight: "bold",
    flex: 1,
  },
  text: {
    marginBottom: 8,
    color: "#333",
    fontSize: 11,
  },
  label: {
    fontWeight: "bold",
    color: "#2962FF",
    marginRight: 4,
  },
  bullet: {
    flexDirection: "row",
    marginLeft: 15,
    marginBottom: 10,
    alignItems: "flex-start",
  },
  bulletPoint: {
    width: 15,
    fontSize: 12,
    color: "#2962FF",
    fontWeight: "bold",
  },
  bulletText: {
    flex: 1,
    color: "#333",
  },
  signatureSection: {
    marginTop: 30,
    paddingTop: 20,
    borderTop: "1px solid #ddd",
  },
  signatureGroup: {
    marginTop: 15,
    marginBottom: 25,
  },
  signatureLabel: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  signatureLine: {
    width: 180,
    borderTop: "1px solid #000",
    paddingTop: 5,
    fontSize: 10,
  },
  footer: {
    marginTop: 40,
    textAlign: "center",
    paddingTop: 20,
    fontSize: 16,
    fontWeight: "bold",
    color: "#2962FF",
  },
  costBox: {
    marginTop: 15,
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderLeft: "4px solid #2962FF",
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  costLabel: {
    fontSize: 11,
    color: "#333",
  },
  costValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#1a237e",
  },
});

export function PDFGenerator({ formData }: { formData: ContractFormData }) {
  const PDFDocument = () => (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={pdfStyles.page}>
        <View style={{ marginTop: 100, alignItems: "center" }}>
          <View style={{ marginBottom: 80, alignItems: "center" }}>
            <Text style={{ fontSize: 14, color: "#2962FF", fontWeight: "bold", marginBottom: 8 }}>
              ━━━━━━━━━━━━━━━━━
            </Text>
            <Text style={{ fontSize: 36, color: "#2962FF", fontWeight: "bold", marginBottom: 4 }}>
              {formData.companyName.split(" ")[0]}
            </Text>
            <Text style={{ fontSize: 14, color: "#666", marginBottom: 20 }}>
              {formData.companyName.split(" ").slice(1).join(" ")}
            </Text>
            <Text style={{ fontSize: 11, color: "#999" }}>{formData.companyLocation}</Text>
            <Text style={{ fontSize: 14, color: "#2962FF", fontWeight: "bold", marginTop: 8 }}>
              ━━━━━━━━━━━━━━━━━
            </Text>
          </View>

          <Text
            style={{
              fontSize: 44,
              color: "#1a237e",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 40,
              letterSpacing: 1.5,
            }}
          >
            SERVICE
          </Text>
          <Text
            style={{
              fontSize: 44,
              color: "#1a237e",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 60,
              letterSpacing: 1.5,
            }}
          >
            AGREEMENT
          </Text>

          <View style={{ width: 200, height: 2, backgroundColor: "#2962FF", marginBottom: 60 }} />

          <View style={{ width: "100%", marginBottom: 40 }}>
            <Text style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>Prepared For:</Text>
            <Text style={{ fontSize: 16, color: "#1a237e", fontWeight: "bold", marginBottom: 4 }}>
              {formData.clientName}
            </Text>
            <Text style={{ fontSize: 11, color: "#666" }}>{formData.clientAddress}</Text>
          </View>

          <View style={{ marginTop: 80 }}>
            <Text style={{ fontSize: 11, color: "#666", textAlign: "center" }}>
              Date: {new Date().toLocaleDateString("en-GB")}
            </Text>
          </View>
        </View>
      </Page>

      {/* Content Pages */}
      <Page size="A4" style={pdfStyles.page}>
        <View style={pdfStyles.header}>
          <Text style={pdfStyles.companyName}>{formData.companyName.split(" ")[0]}</Text>
          <Text style={pdfStyles.subtitle}>{formData.companyName.split(" ").slice(1).join(" ")}</Text>
          <Text style={pdfStyles.subtitle}>{formData.companyLocation}</Text>
          <Text style={pdfStyles.documentTitle}>SERVICE AGREEMENT</Text>
        </View>

        {/* Section 1: Parties */}
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionNumber}>1.</Text>
          <Text style={pdfStyles.sectionTitle}>PARTIES</Text>
        </View>
        <Text style={pdfStyles.text}>This Service Agreement is entered into between:</Text>
        <View style={pdfStyles.bullet}>
          <Text style={pdfStyles.bulletPoint}>•</Text>
          <View style={pdfStyles.bulletText}>
            <Text>
              <Text style={pdfStyles.label}>Service Provider:</Text> {formData.companyName}
            </Text>
            <Text style={{ fontSize: 10, color: "#666" }}>{formData.companyAddress}, {formData.companyLocation}</Text>
            {formData.companyRegistration && (
              <Text style={{ fontSize: 10, color: "#666" }}>Reg. No: {formData.companyRegistration}</Text>
            )}
          </View>
        </View>
        <View style={pdfStyles.bullet}>
          <Text style={pdfStyles.bulletPoint}>•</Text>
          <View style={pdfStyles.bulletText}>
            <Text>
              <Text style={pdfStyles.label}>Client:</Text> {formData.clientName}
            </Text>
            <Text style={{ fontSize: 10, color: "#666" }}>{formData.clientAddress}</Text>
          </View>
        </View>
        <Text style={{ ...pdfStyles.text, marginTop: 12 }}>
          Date: {new Date().toLocaleDateString("en-GB")}
        </Text>

        {/* Section 2: Project Details */}
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionNumber}>2.</Text>
          <Text style={pdfStyles.sectionTitle}>PROJECT DETAILS</Text>
        </View>
        <View style={pdfStyles.bullet}>
          <Text style={pdfStyles.bulletPoint}>•</Text>
          <View style={pdfStyles.bulletText}>
            <Text>
              <Text style={pdfStyles.label}>Project Name:</Text> {formData.projectName}
            </Text>
          </View>
        </View>
        {formData.projectDescription && (
          <View style={pdfStyles.bullet}>
            <Text style={pdfStyles.bulletPoint}>•</Text>
            <View style={pdfStyles.bulletText}>
              <Text>
                <Text style={pdfStyles.label}>Description:</Text> {formData.projectDescription}
              </Text>
            </View>
          </View>
        )}

        {/* Section 3: Cost & Payment */}
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionNumber}>3.</Text>
          <Text style={pdfStyles.sectionTitle}>PROJECT COST & PAYMENT TERMS</Text>
        </View>
        <View style={pdfStyles.costBox}>
          <View style={pdfStyles.costRow}>
            <Text style={pdfStyles.costLabel}>Project Cost:</Text>
            <Text style={pdfStyles.costValue}>NPR {Number(formData.totalCost).toLocaleString()}</Text>
          </View>
          {!formData.includeVat && (
            <View style={pdfStyles.costRow}>
              <Text style={pdfStyles.costLabel}>VAT ({formData.vatPercentage}%):</Text>
              <Text style={pdfStyles.costValue}>
                NPR {(Number(formData.totalCost) * (Number(formData.vatPercentage) / 100)).toLocaleString()}
              </Text>
            </View>
          )}
          <View
            style={{
              ...pdfStyles.costRow,
              marginTop: 8,
              paddingTop: 8,
              borderTop: "1px solid #ddd",
            }}
          >
            <Text style={{ ...pdfStyles.costLabel, fontWeight: "bold" }}>Grand Total:</Text>
            <Text style={{ ...pdfStyles.costValue, fontSize: 12 }}>
              NPR{" "}
              {(
                Number(formData.totalCost) *
                (formData.includeVat ? 1 : 1 + Number(formData.vatPercentage) / 100)
              ).toLocaleString()}
            </Text>
          </View>
        </View>

        <Text style={{ ...pdfStyles.text, marginTop: 14, fontWeight: "bold" }}>Payment Schedule:</Text>
        {formData.paymentSchedule.map((milestone, index) => (
          <View key={index} style={pdfStyles.bullet}>
            <Text style={pdfStyles.bulletPoint}>•</Text>
            <Text style={pdfStyles.bulletText}>
              {milestone.percentage}% – {milestone.description}
            </Text>
          </View>
        ))}

        {/* Section 4: Deliverables */}
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionNumber}>4.</Text>
          <Text style={pdfStyles.sectionTitle}>SCOPE OF WORK & DELIVERABLES</Text>
        </View>
        {formData.deliverables.map((item, index) => (
          <View key={index} style={pdfStyles.bullet}>
            <Text style={pdfStyles.bulletPoint}>•</Text>
            <Text style={pdfStyles.bulletText}>{item}</Text>
          </View>
        ))}

        {/* Section 5: Support & Warranty */}
        <View style={pdfStyles.sectionHeader}>
          <Text style={pdfStyles.sectionNumber}>5.</Text>
          <Text style={pdfStyles.sectionTitle}>SUPPORT & WARRANTY</Text>
        </View>
        <View style={pdfStyles.bullet}>
          <Text style={pdfStyles.bulletPoint}>•</Text>
          <Text style={pdfStyles.bulletText}>
            Warranty Period: {formData.warrantyPeriod} months from project delivery
          </Text>
        </View>
        <View style={pdfStyles.bullet}>
          <Text style={pdfStyles.bulletPoint}>•</Text>
          <Text style={pdfStyles.bulletText}>{formData.maintenanceTerms}</Text>
        </View>
        {formData.includeAMC && (
          <View style={pdfStyles.bullet}>
            <Text style={pdfStyles.bulletPoint}>•</Text>
            <Text style={pdfStyles.bulletText}>
              Optional Annual Maintenance Contract (AMC): 20% of project cost per year
            </Text>
          </View>
        )}

        {/* Section 6: Signatures */}
        <View style={pdfStyles.signatureSection}>
          <View style={pdfStyles.sectionHeader}>
            <Text style={pdfStyles.sectionNumber}>6.</Text>
            <Text style={pdfStyles.sectionTitle}>AUTHORIZED SIGNATURES</Text>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View style={pdfStyles.signatureGroup}>
              <Text style={pdfStyles.signatureLabel}>For Service Provider:</Text>
              <Text style={{ fontSize: 10, color: "#666", marginBottom: 12 }}>
                {formData.companyName}
              </Text>
              <View style={pdfStyles.signatureLine}></View>
              <Text style={{ fontSize: 9, color: "#333", marginTop: 4 }}>Name: {formData.directorName}</Text>
              <Text style={{ fontSize: 9, color: "#333" }}>Position: {formData.directorPosition}</Text>
              <Text style={{ fontSize: 9, color: "#666", marginTop: 4 }}>Date: _______________</Text>
            </View>

            <View style={pdfStyles.signatureGroup}>
              <Text style={pdfStyles.signatureLabel}>For Client:</Text>
              <Text style={{ fontSize: 10, color: "#666", marginBottom: 12 }}>{formData.clientName}</Text>
              <View style={pdfStyles.signatureLine}></View>
              <Text style={{ fontSize: 9, color: "#333", marginTop: 4 }}>Name: {formData.clientContactPerson}</Text>
              <Text style={{ fontSize: 9, color: "#333" }}>Position: _____________________</Text>
              <Text style={{ fontSize: 9, color: "#666", marginTop: 4 }}>Date: _______________</Text>
            </View>
          </View>
        </View>
      </Page>

      {/* Closing Page */}
      <Page size="A4" style={pdfStyles.page}>
        <View style={{ marginTop: 120, alignItems: "center", height: "100%" }}>
          <View style={{ width: 120, height: 3, backgroundColor: "#2962FF", marginBottom: 40 }} />

          <Text
            style={{
              fontSize: 48,
              color: "#1a237e",
              fontWeight: "bold",
              textAlign: "center",
              marginBottom: 30,
              letterSpacing: 1,
            }}
          >
            Thank You!
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: "#666",
              textAlign: "center",
              marginBottom: 50,
            }}
          >
            We look forward to partnering with you
          </Text>

          <View
            style={{
              backgroundColor: "#f5f5f5",
              padding: 25,
              borderRadius: 8,
              width: "80%",
              marginBottom: 50,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                color: "#2962FF",
                fontWeight: "bold",
                marginBottom: 15,
                textAlign: "center",
              }}
            >
              Contact Information
            </Text>

            <View style={{ marginBottom: 12 }}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: "bold",
                  color: "#333",
                }}
              >
                {formData.companyName}
              </Text>
              <Text style={{ fontSize: 10, color: "#666", marginTop: 4 }}>
                {formData.companyAddress}
              </Text>
              <Text style={{ fontSize: 10, color: "#666" }}>{formData.companyLocation}</Text>
            </View>

            <View style={{ paddingTop: 12, borderTop: "1px solid #ddd" }}>
              <Text style={{ fontSize: 10, color: "#333", marginBottom: 6 }}>
                📞 Phone: {formData.companyPhone}
              </Text>
              <Text style={{ fontSize: 10, color: "#333", marginBottom: 6 }}>
                ✉ Email: {formData.companyEmail}
              </Text>
              {formData.companyWebsite && (
                <Text style={{ fontSize: 10, color: "#333" }}>
                  🌐 Website: {formData.companyWebsite}
                </Text>
              )}
            </View>
          </View>

          <View style={{ marginTop: "auto", marginBottom: 30, alignItems: "center" }}>
            <Text
              style={{
                fontSize: 10,
                color: "#999",
                textAlign: "center",
                marginBottom: 8,
              }}
            >
              Signature Date: _______________
            </Text>
            <Text
              style={{
                fontSize: 9,
                color: "#bbb",
                textAlign: "center",
              }}
            >
              © {new Date().getFullYear()} {formData.companyName}. All rights reserved.
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );

  return PDFDocument;
}

export async function generatePDF(formData: ContractFormData) {
  const PDFDoc = PDFGenerator({ formData });
  return await pdf(<PDFDoc />).toBlob();
}

export async function generateDOCX(formData: ContractFormData) {
  const { Packer, Document: DocxDocument, Paragraph, TextRun, AlignmentType } = await import("docx");
  
  const {
    companyName,
    directorName,
    clientName,
    projectName,
    projectDescription,
    totalCost,
    vatPercentage,
    includeVat,
    paymentSchedule,
    warrantyPeriod,
    maintenanceTerms,
  } = formData;

  const doc = new DocxDocument({
    sections: [
      {
        children: [
          // Header
          new Paragraph({
            children: [new TextRun({ text: companyName, bold: true, size: 32 })],
            alignment: AlignmentType.CENTER,
          }),
          new Paragraph({
            children: [new TextRun({ text: "SERVICE AGREEMENT", bold: true, size: 48 })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),

          // Date and Details
          new Paragraph({
            children: [new TextRun(`Date: ${new Date().toLocaleDateString()}`)],
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`Between: ${companyName}`)],
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`And: ${clientName}`)],
            spacing: { after: 400 },
          }),

          // Section 1: Project Details
          new Paragraph({
            children: [new TextRun({ text: "1. PROJECT DETAILS", bold: true, size: 24 })],
            spacing: { before: 200, after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`Project Name: ${projectName}`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun(`Description: ${projectDescription}`)],
            spacing: { after: 400 },
          }),

          // Section 2: Pricing
          new Paragraph({
            children: [new TextRun({ text: "2. PRICING & PAYMENT", bold: true, size: 24 })],
            spacing: { before: 200, after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`Total Cost: Rs. ${totalCost}`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun(`VAT (${vatPercentage}%): ${includeVat ? "Included" : "Not Included"}`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Grand Total: Rs. ${Number(totalCost) * (includeVat ? 1 : 1 + Number(vatPercentage) / 100)}`,
                bold: true,
              }),
            ],
            spacing: { after: 400 },
          }),

          // Section 3: Payment Schedule
          new Paragraph({
            children: [new TextRun({ text: "3. PAYMENT SCHEDULE", bold: true, size: 24 })],
            spacing: { before: 200, after: 200 },
          }),
          ...paymentSchedule.map(
            (milestone, index) =>
              new Paragraph({
                children: [new TextRun(`Milestone ${index + 1}: ${milestone.description} - ${milestone.percentage}%`)],
                spacing: { after: 100 },
              })
          ),
          new Paragraph({
            children: [new TextRun("")],
            spacing: { after: 400 },
          }),

          // Section 4: Terms
          new Paragraph({
            children: [new TextRun({ text: "4. WARRANTY & MAINTENANCE", bold: true, size: 24 })],
            spacing: { before: 200, after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`Warranty Period: ${warrantyPeriod} months`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun(`Maintenance Terms: ${maintenanceTerms}`)],
            spacing: { after: 400 },
          }),

          // Signatures
          new Paragraph({
            children: [new TextRun({ text: "5. SIGNATURES", bold: true, size: 24 })],
            spacing: { before: 200, after: 300 },
          }),
          new Paragraph({
            children: [new TextRun(`For ${companyName}:`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun("___________________________")],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [new TextRun(`Name: ${directorName}`)],
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [new TextRun(`For ${clientName}:`)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun("___________________________")],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [new TextRun(`Name: _______________`)],
            spacing: { after: 400 },
          }),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
}
