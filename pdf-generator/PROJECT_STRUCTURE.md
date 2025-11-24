# Project Structure

## Folder Organization

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
│
├── components/
│   └── ui/                  # UI components (buttons, cards, inputs, etc.)
│       ├── button.tsx
│       ├── card.tsx
│       ├── checkbox.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       └── textarea.tsx
│
├── constants/
│   └── index.ts             # Application constants
│       - Company info
│       - Default form data
│       - Scope items
│       - Payment schedules
│       - Color definitions
│
├── hooks/
│   ├── useFormData.ts       # Form state management
│   ├── usePdfGeneration.ts  # PDF/DOCX generation logic
│   └── index.ts             # Exports
│
├── lib/
│   └── utils.ts             # Utility functions
│
├── types/
│   └── index.ts             # TypeScript type definitions
│       - FormData interface
│       - CompanyInfo interface
│
└── utils/
    └── pdf/
        ├── document.tsx     # PDF document structure and components
        ├── styles.ts        # PDF styles using StyleSheet
        └── index.ts         # Exports
```

## Key Features

### 1. **Constants** (`src/constants/`)
Centralized configuration for:
- Company information
- Form default values
- Scope of work items
- Payment schedules
- Color schemes

### 2. **Custom Hooks** (`src/hooks/`)
- **useFormData**: Manages form state and updates
- **usePdfGeneration**: Handles PDF and DOCX generation with error handling

### 3. **PDF Generation** (`src/utils/pdf/`)
- **document.tsx**: Modular PDF page components (Cover, Content, Closing)
- **styles.ts**: Centralized PDF styling
- Type-safe PDF document creation

### 4. **Type Safety** (`src/types/`)
Interfaces for:
- Form data validation
- Company information
- Better IDE support and error detection

## Benefits of This Structure

✅ **Separation of Concerns**: Logic, UI, and styling are separated  
✅ **Reusability**: Hooks and utilities can be used across components  
✅ **Maintainability**: Easy to locate and update specific features  
✅ **Scalability**: Simple to add new features without affecting existing code  
✅ **Type Safety**: Full TypeScript support throughout  
✅ **DRY Principle**: No code duplication  

## File Dependencies

```
page.tsx (Main)
├── hooks/useFormData.ts
├── hooks/usePdfGeneration.ts
├── utils/pdf/document.tsx
│   ├── utils/pdf/styles.ts
│   ├── constants/index.ts
│   └── types/index.ts
└── UI Components
```

## Adding New Features

1. **New constant?** → Add to `src/constants/index.ts`
2. **New hook?** → Create in `src/hooks/` and export from `index.ts`
3. **New PDF section?** → Add component in `src/utils/pdf/document.tsx`
4. **New type?** → Add to `src/types/index.ts`

This structure keeps the codebase organized and makes it easy to navigate and maintain!
