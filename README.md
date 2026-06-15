# Organization Chart Generator

Enterprise Grade · A4 Landscape · Multi-Page PDF Organization Chart Generator

Generate enterprise organization charts from Excel and export professional multi-page PDF reports — in minutes, not hours.

## Live Demo

🔗 https://org-chart-generator-ashen.vercel.app/

---

## Project Preview

### Home Page

![Home Page](./screenshots/home-page.png)

### Wizard Flow

![Wizard](./screenshots/wizard.png)

### React Flow Organization Chart

![React Flow Preview](./screenshots/react-flow-preview.png)

### PDF Preview

![PDF Preview](./screenshots/pdf-preview.png)

### Generated PDF

![Generated PDF](./screenshots/generated-pdf.png)

---

## Overview

Organization Chart Generator is an enterprise-grade web application that transforms Excel-based employee hierarchy data into professional multi-page PDF organization charts.

The application provides a complete guided workflow for:

* Company Branding
* Employee Photo Management
* Excel Hierarchy Import
* Organization Chart Visualization
* PDF Preview
* High-Resolution PDF Export

Designed for HR teams, administrators, management teams, and enterprises that need printable organization charts without manually creating diagrams.

---

## Key Features

### Company Branding

* Upload company logo (PNG)
* Company name displayed on every PDF page
* Persistent branding configuration

### Employee Photos

* Bulk upload JPG/JPEG photos
* Drag-and-drop support
* Search uploaded photos
* Replace existing photos automatically
* Missing photo detection

### Excel Import

Supported formats:

* .xlsx
* .xls

Required columns:

| No | Name | Reporting Name | Designation |
| -- | ---- | -------------- | ----------- |

Features:

* Data validation
* Instant preview
* Employee count
* Error reporting

### Interactive Organization Chart

Built using React Flow.

Features:

* Zoom
* Pan
* Hierarchy visualization
* Reporting structure mapping
* Live updates

### PDF Preview

Preview before exporting:

* Overview page
* Manager-wise pages
* Employee photos
* Company branding
* Page numbering

### Multi-Page PDF Export

Enterprise-quality export:

* A4 Landscape
* High Resolution
* Print Friendly
* Company Branding
* Employee Photos
* Auto Pagination
* Generation Timestamp

---

## How It Works

### Step 1 — Company Information

* Enter company name
* Upload PNG logo

### Step 2 — Employee Photos

* Upload JPG employee photos
* Replace existing photos automatically

### Step 3 — Upload Excel File

Upload employee hierarchy file.

Required columns:

* No
* Name
* Reporting Name
* Designation

### Step 4 — Preview & Review

Review:

* Company information
* Employee statistics
* Missing photos
* React Flow chart
* PDF preview

### Step 5 — Generate PDF

Generate and download a professional multi-page organization chart PDF.

---

## Dashboard Statistics

The application automatically calculates:

* Total Employees
* Managers
* Departments
* Uploaded Photos
* Missing Photos
* Photo Coverage %

---

## Tech Stack

### Frontend

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS v4
* shadcn/ui

### State Management

* Zustand
* Zustand Persist

### Visualization

* React Flow

### Data Processing

* SheetJS (xlsx)

### PDF Generation

* jsPDF
* html2canvas

### Validation

* Zod

### Notifications

* Sonner Toast

---

## Project Structure

```text
src/
├── app/
├── components/
├── features/
│   ├── company/
│   ├── photos/
│   ├── excel/
│   ├── preview/
│   ├── pdf/
│   └── wizard/
├── hooks/
├── services/
├── store/
├── types/
└── utils/
```

## Enterprise Features

* Multi-Step Wizard
* Persisted State
* Drag-and-Drop Uploads
* Missing Photo Detection
* Interactive Org Chart
* PDF Preview Engine
* Auto Cleanup After Export
* Responsive Design
* Dark Mode Support
* TypeScript Strict Mode
* Enterprise Folder Structure

---

## Installation

```bash
git clone <repository-url>

cd organization-chart-generator

npm install

npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## Future Enhancements

* Azure Blob Storage Integration
* Department-Based Filtering
* Searchable PDF Export
* Multiple Company Templates
* Employee Directory Export
* Role-Based Access Control
* Cloud Storage Support
* Shareable PDF Links

---

## Author

Bhavik Gohil

UI/UX Designer & Front-End Developer

Specialized in:

* React.js
* Next.js
* TypeScript
* Enterprise Dashboard Applications
* CRM & ERP Systems

---

## License

MIT License
