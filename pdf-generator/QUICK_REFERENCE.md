# 🚀 Quick Reference Guide

## Project Overview

**NepaTronix Agreement Generator** - A professional service agreement document generator with PDF/DOCX export capabilities.

## 📁 Folder Structure at a Glance

```
src/
├── app/              # Next.js pages
├── components/       # Reusable UI components
├── constants/        # App configuration & defaults
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── types/            # TypeScript interfaces
└── utils/pdf/        # PDF generation logic
```

## 🎯 Key Files & Their Purpose

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main UI component with form and preview |
| `constants/index.ts` | Company info, defaults, colors, scope items |
| `types/index.ts` | TypeScript interfaces (FormData, CompanyInfo) |
| `hooks/useFormData.ts` | Form state management (prepared) |
| `hooks/usePdfGeneration.ts` | PDF/DOCX generation logic |
| `utils/pdf/document.tsx` | PDF document structure (3 pages) |
| `utils/pdf/styles.ts` | PDF StyleSheet definitions |

## 💻 How It Works

### 1. User Fills Form
```tsx
- Client Name
- Client Address  
- Contact Person
- Project Name
- Total Cost
- VAT Checkbox
- AMC Checkbox
```

### 2. Clicks Action Button
```
[Generate Preview] → Shows live PDF in iframe
[Download PDF]     → Downloads 3-page PDF
[Download DOCX]    → Downloads formatted Word document
```

### 3. System Generates Document
```
Form Data → PDF Generation → Document Created → Downloaded
  ↓            ↓                ↓                  ↓
Input      createPDFDoc()   3-page PDF         User File
```

## 🎨 UI Features

- **Dark Theme**: Slate-to-blue-to-purple gradient
- **Glass Cards**: Modern frosted glass effect
- **Gradient Buttons**: Smooth color transitions
- **Responsive**: Works on mobile and desktop
- **Icons**: Visual indicators for actions
- **Toast Notifications**: Feedback on actions

## 📄 PDF Document Structure

```
Page 1: Cover Page
├─ Company branding
├─ Service Agreement title
├─ Client information
└─ Date

Page 2: Content
├─ Header with company info
├─ 1. Parties
├─ 2. Project Details
├─ 3. Cost & Payment Terms
├─ 4. Scope of Work
├─ 5. Support & Warranty
└─ 6. Signatures

Page 3: Closing
├─ Thank You message
├─ Contact Information
└─ Copyright notice
```

## 🔧 Adding New Features

### Add New Form Field
```
1. Add state: const [newField, setNewField] = useState("")
2. Add Input component in form
3. Add to FormData type
4. Pass to PDF generation
```

### Add New PDF Section
```
1. Edit utils/pdf/document.tsx
2. Add new View component
3. Use pdfStyles from styles.ts
4. Update ContentPage() component
```

### Add New Configuration
```
1. Add to constants/index.ts
2. Export from constants
3. Import in component/hook
4. Use throughout app
```

## 📊 Data Structure

### FormData Type
```typescript
{
  clientName: string
  clientAddress: string
  clientContactPerson: string
  projectName: string
  totalCost: string
  vatIncluded: boolean
  includeAMC: boolean
}
```

### PDF Colors
```
Primary: #2962FF (Blue)
Dark: #1a237e (Dark Blue)
Gray: #666
Text: #333
Background: #f5f5f5
```

## 🎬 Event Flow

```
User Input → Form State Update → Button Click
                    ↓
            Hook Handler Invoked
                    ↓
        Generate PDF/DOCX Document
                    ↓
        Return blob/object URL
                    ↓
        Display in iframe or trigger download
                    ↓
        Show success/error toast
```

## 🔌 External Libraries Used

| Library | Purpose |
|---------|---------|
| `@react-pdf/renderer` | PDF generation |
| `docx` | DOCX file creation |
| `file-saver` | File download |
| `sonner` | Toast notifications |
| `lucide-react` | Icons |

## ⚙️ Customization Tips

### Change Company Name
→ Edit `constants/index.ts` → `COMPANY_INFO.name`

### Change Colors
→ Edit `constants/index.ts` → `PDF_COLORS`
→ Also edit className gradients in `app/page.tsx`

### Change Default Form Values
→ Edit `constants/index.ts` → `DEFAULT_FORM_DATA`

### Modify PDF Layout
→ Edit `utils/pdf/document.tsx` → ContentPage component

### Update Payment Schedule
→ Edit `constants/index.ts` → `PAYMENT_SCHEDULE`

### Change Scope Items
→ Edit `constants/index.ts` → `SCOPE_ITEMS`

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| PDF not previewing | Check constants and formData |
| Styles not applying | Verify StyleSheet in pdf/styles.ts |
| Download not working | Check browser console for errors |
| Form not updating | Verify useState hook |
| Toast not showing | Check sonner import |

## 📈 Performance Notes

- PDF generation happens client-side (no server needed)
- Efficient use of StyleSheet for PDF styling
- Hooks prevent unnecessary re-renders
- Modular code allows tree-shaking

## 🔐 Security Notes

- All data stays in browser (no server upload)
- PDF generation uses reputable library
- File names sanitized before download
- No sensitive data stored

## 📚 Documentation Files

- **PROJECT_STRUCTURE.md** - Detailed folder layout
- **ARCHITECTURE.md** - System design diagrams
- **IMPROVEMENTS.md** - What was improved
- **QUICK_REFERENCE.md** (this file) - Quick guide

## 🚀 Future Enhancements

- [ ] Form validation
- [ ] Autosave to localStorage
- [ ] Template selection
- [ ] Batch generation
- [ ] Theme toggle
- [ ] More PDF customization
- [ ] Email integration
- [ ] Cloud storage support

## 📞 Support

For issues or questions, refer to the appropriate documentation file or examine the source code in the modular structure.

---

**Version**: 1.0.0  
**Last Updated**: November 24, 2025  
**Status**: ✅ Production Ready
