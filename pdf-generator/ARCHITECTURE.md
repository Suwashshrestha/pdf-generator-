# 🏗️ Architecture & Component Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                       User Interface                             │
│                      (Modern Dark Theme)                         │
│                                                                  │
│  ┌──────────────────────┐    ┌────────────────────────────┐   │
│  │   Form Section       │    │   Preview Section          │   │
│  │                      │    │                            │   │
│  │  • Client Name       │    │  • Live PDF Preview        │   │
│  │  • Address           │    │  • Placeholder Message     │   │
│  │  • Contact Person    │    │  • iframe Display          │   │
│  │  • Project Name      │    │                            │   │
│  │  • Total Cost        │    │                            │   │
│  │  • VAT Checkbox      │    │                            │   │
│  │  • AMC Checkbox      │    │                            │   │
│  │                      │    │                            │   │
│  │  [Generate Preview]  │    │                            │   │
│  │  [Download PDF]      │    │                            │   │
│  │  [Download DOCX]     │    │                            │   │
│  └──────────────────────┘    └────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              ↓                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                    React Hooks Layer                             │
│                                                                  │
│  ┌──────────────────┐    ┌─────────────────────────────────┐  │
│  │ useFormData()    │    │ usePdfGeneration()              │  │
│  │                  │    │                                 │  │
│  │ • Form state     │    │ • generatePdfPreview()          │  │
│  │ • updateField()  │    │ • downloadPdf()                 │  │
│  │ • resetForm()    │    │ • downloadDocx()                │  │
│  │                  │    │ • Error handling                │  │
│  │ Manages:         │    │ • Toast notifications           │  │
│  │ - clientName     │    │                                 │  │
│  │ - clientAddress  │    │ Uses:                           │  │
│  │ - contactPerson  │    │ - @react-pdf/renderer          │  │
│  │ - projectName    │    │ - docx library                  │  │
│  │ - totalCost      │    │ - file-saver                    │  │
│  │ - vatIncluded    │    │                                 │  │
│  │ - includeAMC     │    │                                 │  │
│  └──────────────────┘    └─────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
              ↓                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                  Utilities & Services Layer                      │
│                                                                  │
│  ┌──────────────────────┐    ┌──────────────────────────────┐  │
│  │   PDF Generation     │    │    Constants & Config        │  │
│  │   (utils/pdf/)       │    │    (constants/)              │  │
│  │                      │    │                              │  │
│  │ • document.tsx       │    │ • COMPANY_INFO               │  │
│  │   - CoverPage()      │    │ • SCOPE_ITEMS                │  │
│  │   - ContentPage()    │    │ • PAYMENT_SCHEDULE           │  │
│  │   - ClosingPage()    │    │ • DEFAULT_FORM_DATA          │  │
│  │   - createPDFDoc()   │    │ • PDF_COLORS                 │  │
│  │                      │    │                              │  │
│  │ • styles.ts          │    │ ┌──────────────────────────┐ │  │
│  │   - pdfStyles        │    │ │   Type Definitions       │ │  │
│  │   - StyleSheet       │    │ │   (types/)               │ │  │
│  │                      │    │ │                          │ │  │
│  │ • index.ts (exports) │    │ │ • FormData interface     │ │  │
│  └──────────────────────┘    │ │ • CompanyInfo interface  │ │  │
│                              │ └──────────────────────────┘ │  │
└─────────────────────────────────────────────────────────────────┘
              ↓                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                     External Libraries                           │
│                                                                  │
│  @react-pdf/renderer  │  docx  │  file-saver  │  sonner        │
│     (PDF generation)  │ (DOCX) │ (Download)   │ (Toasts)       │
└─────────────────────────────────────────────────────────────────┘
              ↓                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                      User Downloads                              │
│                                                                  │
│  PDF File                          DOCX File                   │
│  (3-page professional document)     (Formatted document)        │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────────┐
│  User Input     │
│  (Form Fields)  │
└────────┬────────┘
         │
         ↓
┌─────────────────────────────────┐
│ handleGeneratePreview()         │
│                                 │
│  1. Collect form data           │
│  2. Pass to generatePdfPreview()│
└────────┬────────────────────────┘
         │
         ↓
┌──────────────────────────────────────────┐
│ usePdfGeneration Hook                    │
│                                          │
│  generatePdfPreview(formData)            │
│  ├─ createPDFDocument(formData)          │
│  ├─ pdf(doc).toBlob()                    │
│  ├─ URL.createObjectURL(blob)            │
│  └─ return blob URL                      │
└────────┬─────────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────────┐
│ createPDFDocument()                      │
│ (src/utils/pdf/document.tsx)             │
│                                          │
│  ├─ CoverPage (with client info)        │
│  ├─ ContentPage (with all sections)     │
│  └─ ClosingPage (thank you)             │
│                                          │
│  Uses:                                   │
│  ├─ @/utils/pdf/styles                  │
│  ├─ @/constants                         │
│  └─ Form data                           │
└────────┬─────────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────────┐
│ PDF Generation                           │
│ (@react-pdf/renderer)                    │
│                                          │
│  Document → Pages → Components → Blob   │
└────────┬─────────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────────┐
│ State Update & Display                   │
│                                          │
│  setPreviewBlob(blobUrl)                 │
│  toast.success("Preview ready!")         │
│  Display in iframe                       │
└──────────────────────────────────────────┘
```

## Component Hierarchy

```
Home (page.tsx)
│
├─ Header Section
│  └─ Company Branding
│
└─ Main Grid (2 columns)
   │
   ├─ Form Card
   │  │
   │  ├─ Card Header (Gradient)
   │  │
   │  └─ Card Content
   │     │
   │     ├─ Form Fields Grid
   │     │  ├─ Client Name Input
   │     │  ├─ Client Address Input
   │     │  ├─ Contact Person Input
   │     │  ├─ Project Name Input
   │     │  ├─ Total Cost Input
   │     │  └─ Options (Checkboxes)
   │     │
   │     └─ Action Buttons
   │        ├─ Generate Preview (Blue)
   │        ├─ Download PDF (Green)
   │        └─ Download DOCX (Purple)
   │
   └─ Preview Card
      │
      ├─ Card Header (Gradient)
      │
      └─ Card Content
         └─ iframe or Placeholder
```

## State Management Flow

```
┌─────────────────────────────────────────────┐
│         Component State (useState)           │
├─────────────────────────────────────────────┤
│ • clientName                                │
│ • clientAddress                             │
│ • clientContactPerson                       │
│ • projectName                               │
│ • totalCost                                 │
│ • vatIncluded                               │
│ • includeAMC                                │
│ • previewBlob (URL)                         │
└────────┬────────────────────────────────────┘
         │
         ├─→ Event Handlers
         │   ├─ handleGeneratePreview()
         │   ├─ handleDownloadPdf()
         │   └─ handleDownloadDocx()
         │
         └─→ Custom Hooks
             ├─ useFormData() [for future]
             └─ usePdfGeneration()
                 ├─ generatePdfPreview()
                 ├─ downloadPdf()
                 └─ downloadDocx()
```

## Folder Dependencies

```
page.tsx (Main)
    │
    ├── hooks/
    │   ├── usePdfGeneration.ts
    │   │   ├── @/utils/pdf
    │   │   │   ├── document.tsx
    │   │   │   │   ├── @/constants
    │   │   │   │   ├── @/types
    │   │   │   │   └── @/utils/pdf/styles.ts
    │   │   │   └── styles.ts
    │   │   ├── @/constants
    │   │   ├── @/types
    │   │   └── external libs (docx, file-saver)
    │   │
    │   └── useFormData.ts [prepared for future use]
    │       └── @/types
    │
    ├── constants/
    │   └── index.ts
    │
    ├── types/
    │   └── index.ts
    │
    └── components/ui/
        ├── button.tsx
        ├── card.tsx
        ├── input.tsx
        ├── checkbox.tsx
        └── label.tsx
```

---

## Key Points

✅ **Modular Design**: Each module has a single responsibility
✅ **Type Safety**: Full TypeScript with interfaces
✅ **Separation of Concerns**: Logic, UI, and styles separated
✅ **Reusability**: Hooks and utilities can be used elsewhere
✅ **Scalability**: Easy to add new features
✅ **Maintainability**: Clear structure and organization
✅ **Performance**: Optimized PDF generation with error handling

