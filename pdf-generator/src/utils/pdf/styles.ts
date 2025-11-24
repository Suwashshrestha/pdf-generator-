import { StyleSheet } from "@react-pdf/renderer";
import { PDF_COLORS } from "@/constants";

export const pdfStyles = StyleSheet.create({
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
    borderBottom: `3px solid ${PDF_COLORS.primary}`,
  },
  companyName: {
    fontSize: 28,
    color: PDF_COLORS.primary,
    fontWeight: "bold",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 11,
    color: PDF_COLORS.gray,
    textAlign: "center",
    marginBottom: 15,
  },
  documentTitle: {
    fontSize: 26,
    color: PDF_COLORS.dark,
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
    borderBottom: `2px solid ${PDF_COLORS.primary}`,
  },
  sectionNumber: {
    fontSize: 16,
    color: PDF_COLORS.primary,
    fontWeight: "bold",
    marginRight: 8,
    width: 25,
  },
  sectionTitle: {
    fontSize: 14,
    color: PDF_COLORS.dark,
    fontWeight: "bold",
    flex: 1,
  },
  text: {
    marginBottom: 8,
    color: PDF_COLORS.text,
    fontSize: 11,
  },
  label: {
    fontWeight: "bold",
    color: PDF_COLORS.primary,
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
    color: PDF_COLORS.primary,
    fontWeight: "bold",
  },
  bulletText: {
    flex: 1,
    color: PDF_COLORS.text,
  },
  signatureSection: {
    marginTop: 30,
    paddingTop: 20,
    borderTop: `1px solid ${PDF_COLORS.border}`,
  },
  signatureGroup: {
    marginTop: 15,
    marginBottom: 25,
  },
  signatureLabel: {
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 15,
    color: PDF_COLORS.text,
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
    color: PDF_COLORS.primary,
  },
  costBox: {
    marginTop: 15,
    padding: 12,
    backgroundColor: PDF_COLORS.lightGray,
    borderLeft: `4px solid ${PDF_COLORS.primary}`,
  },
  costRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  costLabel: {
    fontSize: 11,
    color: PDF_COLORS.text,
  },
  costValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: PDF_COLORS.dark,
  },
});
