# Organization Chart Generator

### Enterprise-Grade · A4 Landscape · Multi-Page PDF Organization Chart Generator

Generate professional organization charts from Excel employee hierarchy data and export high-resolution, multi-page PDF reports with company branding and employee photos.

Designed as a practical enterprise frontend application demonstrating modern React and Next.js architecture, reusable components, client-side data processing, state management, validation, interactive visualization, and PDF generation.

---

## 🚀 Live Demo

🔗 https://org-chart-generator-ashen.vercel.app/

---

## 📸 Project Preview

### Home Page

![Home Page](./screenshots/home-page.png)

### Wizard Flow

![Wizard Flow](./screenshots/wizard-flow.png)

### Interactive Organization Chart

![Interactive Organization Chart](./screenshots/organization-chart.png)

### PDF Preview

![PDF Preview](./screenshots/pdf-preview.png)

### Generated PDF

![Generated PDF](./screenshots/generated-pdf.png)

---

## 📋 Overview

Organization Chart Generator is a web application that transforms Excel-based employee hierarchy data into professional, printable organization charts.

The application provides a guided workflow for:

- Company branding
- Employee photo management
- Excel hierarchy import
- Employee data validation
- Interactive organization chart visualization
- PDF preview
- High-resolution multi-page PDF generation

The goal is to simplify a process that is often handled manually using presentation or diagramming tools.

Instead of manually creating and maintaining organization charts, users can provide structured employee data and generate a professional organization chart through a guided workflow.

---

## 💡 Why I Built This

I built this project to solve a common enterprise requirement: converting employee hierarchy data from Excel into a professional, interactive, and print-ready organization chart.

The project was also an opportunity to apply modern frontend engineering practices to a real-world business workflow.

The main engineering goals were:

- Build a scalable React and Next.js architecture
- Create reusable and maintainable UI components
- Process and validate Excel data on the client side
- Manage complex multi-step application state
- Visualize hierarchical employee relationships interactively
- Generate high-resolution multi-page PDFs
- Provide a responsive enterprise-style user experience
- Maintain strong type safety with TypeScript

---

# ✨ Key Features

## 🏢 Company Branding

- Upload company logo in PNG format
- Configure company name
- Display company branding throughout the generated PDF
- Persist branding configuration during the workflow

---

## 👤 Employee Photo Management

- Bulk upload employee photos
- JPG/JPEG support
- Drag-and-drop upload
- Search uploaded photos
- Replace existing photos automatically
- Detect employees with missing photos
- Display photo coverage statistics

---

## 📊 Excel Import

Supports:

- `.xlsx`
- `.xls`

### Required Columns

| Column | Description |
|---|---|
| No | Employee number |
| Name | Employee name |
| Reporting Name | Direct reporting manager |
| Designation | Employee designation |

### Import Features

- Excel file parsing
- Data validation
- Employee count
- Error reporting
- Instant data preview
- Hierarchy relationship processing

---

## 🌳 Interactive Organization Chart

Built using React Flow.

### Features

- Interactive hierarchy visualization
- Zoom
- Pan
- Manager-to-employee relationships
- Dynamic node rendering
- Live chart updates
- Visual reporting structure

---

## 📄 PDF Preview

Users can review the generated organization chart before exporting.

The preview includes:

- Overview page
- Manager-wise pages
- Employee photos
- Company branding
- Page numbering
- A4 landscape layout

---

## 🖨️ Multi-Page PDF Export

Generate professional PDF reports with:

- A4 Landscape format
- High-resolution rendering
- Print-friendly layout
- Company branding
- Employee photos
- Automatic pagination
- Generation timestamp
- Multiple organization chart pages

---

# 🧠 Engineering Highlights

This project was designed around several practical frontend engineering concepts.

### Feature-Based Architecture

The application separates functionality into independent feature modules such as:

- Company
- Employee Photos
- Excel
- Preview
- PDF
- Wizard

This helps keep business logic and UI functionality organized and maintainable.

### Reusable Components

Common UI and application components are designed for reuse across different parts of the workflow.

### Multi-Step Wizard

The application uses a guided workflow to break a complex process into manageable steps:

```text
Company Information
        ↓
Employee Photos
        ↓
Excel Import
        ↓
Data Review
        ↓
Organization Chart
        ↓
PDF Preview
        ↓
PDF Export
