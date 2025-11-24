"use client";

import { Document, Page, Text, View } from "@react-pdf/renderer";
import { pdfStyles } from "./styles";
import { COMPANY_INFO, SCOPE_ITEMS, PAYMENT_SCHEDULE } from "@/constants";
import { FormData } from "@/types";

export const createPDFDocument = (formData: FormData) => {
  const {
    clientName,
    clientAddress,
    clientContactPerson,
    projectName,
    totalCost,
    vatIncluded,
    includeAMC,
  } = formData;

  const grandTotal = Number(totalCost) * (vatIncluded ? 1 : 1.13);

  return (
    <Document>
      {/* Cover Page */}
      <CoverPage clientName={clientName} clientAddress={clientAddress} />

      {/* Content Page */}
      <ContentPage
        clientName={clientName}
        clientAddress={clientAddress}
        clientContactPerson={clientContactPerson}
        projectName={projectName}
        totalCost={totalCost}
        vatIncluded={vatIncluded}
        includeAMC={includeAMC}
      />

      {/* Closing Page */}
      <ClosingPage />
    </Document>
  );
};

const CoverPage = ({
  clientName,
  clientAddress,
}: {
  clientName: string;
  clientAddress: string;
}) => (
  <Page size="A4" style={pdfStyles.page}>
    <View style={{ marginTop: 100, alignItems: "center" }}>
      <View style={{ marginBottom: 80, alignItems: "center" }}>
        <Text
          style={{
            fontSize: 14,
            color: "#2962FF",
            fontWeight: "bold",
            marginBottom: 8,
          }}
        >
          ━━━━━━━━━━━━━━━━━
        </Text>
        <Text style={{ fontSize: 36, color: "#2962FF", fontWeight: "bold", marginBottom: 4 }}>
          {COMPANY_INFO.shortName}
        </Text>
        <Text style={{ fontSize: 14, color: "#666", marginBottom: 20 }}>
          {COMPANY_INFO.name.replace(COMPANY_INFO.shortName + " ", "")}
        </Text>
        <Text style={{ fontSize: 11, color: "#999" }}>
          {COMPANY_INFO.location} | {COMPANY_INFO.country}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#2962FF",
            fontWeight: "bold",
            marginTop: 8,
          }}
        >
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
          {clientName}
        </Text>
        <Text style={{ fontSize: 11, color: "#666" }}>{clientAddress}</Text>
      </View>

      <View style={{ marginTop: 80 }}>
        <Text style={{ fontSize: 11, color: "#666", textAlign: "center" }}>
          Date: {new Date().toLocaleDateString("en-GB")}
        </Text>
      </View>
    </View>
  </Page>
);

const ContentPage = ({
  clientName,
  clientAddress,
  clientContactPerson,
  projectName,
  totalCost,
  vatIncluded,
  includeAMC,
}: FormData) => (
  <Page size="A4" style={pdfStyles.page}>
    <View style={pdfStyles.header}>
      <Text style={pdfStyles.companyName}>{COMPANY_INFO.shortName}</Text>
      <Text style={pdfStyles.subtitle}>Engineering Solution Pvt. Ltd.</Text>
      <Text style={pdfStyles.subtitle}>
        {COMPANY_INFO.location} | {COMPANY_INFO.country}
      </Text>
      <Text style={pdfStyles.documentTitle}>SERVICE AGREEMENT</Text>
    </View>

    {/* Parties Section */}
    <View style={pdfStyles.sectionHeader}>
      <Text style={pdfStyles.sectionNumber}>1.</Text>
      <Text style={pdfStyles.sectionTitle}>PARTIES</Text>
    </View>
    <Text style={pdfStyles.text}>This Service Agreement is entered into between:</Text>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <View style={pdfStyles.bulletText}>
        <Text>
          <Text style={pdfStyles.label}>Service Provider:</Text> {COMPANY_INFO.name}
        </Text>
        <Text style={{ fontSize: 10, color: "#666" }}>
          {COMPANY_INFO.location}, {COMPANY_INFO.country}
        </Text>
      </View>
    </View>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <View style={pdfStyles.bulletText}>
        <Text>
          <Text style={pdfStyles.label}>Client:</Text> {clientName}
        </Text>
        <Text style={{ fontSize: 10, color: "#666" }}>{clientAddress}</Text>
      </View>
    </View>
    <Text style={{ ...pdfStyles.text, marginTop: 12 }}>
      Date: {new Date().toLocaleDateString("en-GB")}
    </Text>

    {/* Project Details Section */}
    <View style={pdfStyles.sectionHeader}>
      <Text style={pdfStyles.sectionNumber}>2.</Text>
      <Text style={pdfStyles.sectionTitle}>PROJECT DETAILS</Text>
    </View>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <View style={pdfStyles.bulletText}>
        <Text>
          <Text style={pdfStyles.label}>Project Name:</Text> {projectName}
        </Text>
      </View>
    </View>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <View style={pdfStyles.bulletText}>
        <Text>
          <Text style={pdfStyles.label}>Scope:</Text> Full automation system including CRM,
          HR, Attendance, Finance, Payroll, and Analytics
        </Text>
      </View>
    </View>

    {/* Cost Section */}
    <View style={pdfStyles.sectionHeader}>
      <Text style={pdfStyles.sectionNumber}>3.</Text>
      <Text style={pdfStyles.sectionTitle}>PROJECT COST & PAYMENT TERMS</Text>
    </View>
    <View style={pdfStyles.costBox}>
      <View style={pdfStyles.costRow}>
        <Text style={pdfStyles.costLabel}>Project Cost:</Text>
        <Text style={pdfStyles.costValue}>NPR {Number(totalCost).toLocaleString()}</Text>
      </View>
      {!vatIncluded && (
        <View style={pdfStyles.costRow}>
          <Text style={pdfStyles.costLabel}>VAT (13%):</Text>
          <Text style={pdfStyles.costValue}>
            NPR {(Number(totalCost) * 0.13).toLocaleString()}
          </Text>
        </View>
      )}
      <View style={{ ...pdfStyles.costRow, marginTop: 8, paddingTop: 8, borderTop: "1px solid #ddd" }}>
        <Text style={{ ...pdfStyles.costLabel, fontWeight: "bold" }}>Grand Total:</Text>
        <Text style={{ ...pdfStyles.costValue, fontSize: 12 }}>
          NPR {(Number(totalCost) * (vatIncluded ? 1 : 1.13)).toLocaleString()}
        </Text>
      </View>
    </View>

    <Text style={{ ...pdfStyles.text, marginTop: 14, fontWeight: "bold" }}>Payment Schedule:</Text>
    {PAYMENT_SCHEDULE.map((item, i) => (
      <View key={i} style={pdfStyles.bullet}>
        <Text style={pdfStyles.bulletPoint}>•</Text>
        <Text style={pdfStyles.bulletText}>
          {item.percentage}% – {item.description}
        </Text>
      </View>
    ))}

    {/* Scope Section */}
    <View style={pdfStyles.sectionHeader}>
      <Text style={pdfStyles.sectionNumber}>4.</Text>
      <Text style={pdfStyles.sectionTitle}>SCOPE OF WORK</Text>
    </View>
    {SCOPE_ITEMS.map((item, i) => (
      <View key={i} style={pdfStyles.bullet}>
        <Text style={pdfStyles.bulletPoint}>•</Text>
        <Text style={pdfStyles.bulletText}>{item}</Text>
      </View>
    ))}

    {/* Support Section */}
    <View style={pdfStyles.sectionHeader}>
      <Text style={pdfStyles.sectionNumber}>5.</Text>
      <Text style={pdfStyles.sectionTitle}>SUPPORT & WARRANTY</Text>
    </View>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <Text style={pdfStyles.bulletText}>Full training for staff (online/offline)</Text>
    </View>
    <View style={pdfStyles.bullet}>
      <Text style={pdfStyles.bulletPoint}>•</Text>
      <Text style={pdfStyles.bulletText}>2 months free maintenance & bug fixes</Text>
    </View>
    {includeAMC && (
      <View style={pdfStyles.bullet}>
        <Text style={pdfStyles.bulletPoint}>•</Text>
        <Text style={pdfStyles.bulletText}>
          Optional Annual Maintenance Contract (AMC): 20% per year
        </Text>
      </View>
    )}

    {/* Signatures Section */}
    <View style={pdfStyles.signatureSection}>
      <View style={pdfStyles.sectionHeader}>
        <Text style={pdfStyles.sectionNumber}>6.</Text>
        <Text style={pdfStyles.sectionTitle}>AUTHORIZED SIGNATURES</Text>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View style={pdfStyles.signatureGroup}>
          <Text style={pdfStyles.signatureLabel}>For Service Provider:</Text>
          <Text style={{ fontSize: 10, color: "#666", marginBottom: 12 }}>
            {COMPANY_INFO.name}
          </Text>
          <View style={pdfStyles.signatureLine}></View>
          <Text style={{ fontSize: 9, color: "#333", marginTop: 4 }}>
            Name: {COMPANY_INFO.directorName}
          </Text>
          <Text style={{ fontSize: 9, color: "#333" }}>Position: {COMPANY_INFO.position}</Text>
          <Text style={{ fontSize: 9, color: "#666", marginTop: 4 }}>Date: _______________</Text>
        </View>

        <View style={pdfStyles.signatureGroup}>
          <Text style={pdfStyles.signatureLabel}>For Client:</Text>
          <Text style={{ fontSize: 10, color: "#666", marginBottom: 12 }}>{clientName}</Text>
          <View style={pdfStyles.signatureLine}></View>
          <Text style={{ fontSize: 9, color: "#333", marginTop: 4 }}>
            Name: {clientContactPerson}
          </Text>
          <Text style={{ fontSize: 9, color: "#333" }}>Position: _____________________</Text>
          <Text style={{ fontSize: 9, color: "#666", marginTop: 4 }}>Date: _______________</Text>
        </View>
      </View>
    </View>

    <Text style={pdfStyles.footer}>Thank You!</Text>
  </Page>
);

const ClosingPage = () => (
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
        <Text style={{ fontSize: 12, color: "#2962FF", fontWeight: "bold", marginBottom: 15, textAlign: "center" }}>
          Contact Information
        </Text>

        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 11, fontWeight: "bold", color: "#333" }}>
            {COMPANY_INFO.name}
          </Text>
          <Text style={{ fontSize: 10, color: "#666", marginTop: 4 }}>{COMPANY_INFO.location}</Text>
          <Text style={{ fontSize: 10, color: "#666" }}>{COMPANY_INFO.country}</Text>
        </View>

        <View style={{ paddingTop: 12, borderTop: "1px solid #ddd" }}>
          <Text style={{ fontSize: 10, color: "#333", marginBottom: 6 }}>
            📞 Phone: {COMPANY_INFO.phone}
          </Text>
          <Text style={{ fontSize: 10, color: "#333", marginBottom: 6 }}>
            ✉ Email: {COMPANY_INFO.email}
          </Text>
          <Text style={{ fontSize: 10, color: "#333" }}>🌐 Website: {COMPANY_INFO.website}</Text>
        </View>
      </View>

      <View style={{ marginTop: "auto", marginBottom: 30, alignItems: "center" }}>
        <Text style={{ fontSize: 10, color: "#999", textAlign: "center", marginBottom: 8 }}>
          Signature Date: _______________
        </Text>
        <Text style={{ fontSize: 9, color: "#bbb", textAlign: "center" }}>
          © {new Date().getFullYear()} {COMPANY_INFO.name} All rights reserved.
        </Text>
      </View>
    </View>
  </Page>
);
