# Organization Chart Generator

### Enterprise-Grade · A4 Landscape · Multi-Page PDF Organization Chart Generator

Generate professional organization charts from Excel employee hierarchy data and export high-resolution, multi-page PDF reports with company branding and employee photos.

Designed as a practical enterprise frontend application demonstrating modern React and Next.js architecture, reusable components, client-side data processing, state management, validation, interactive visualization, and PDF generation.

---

## 🚀 Live Demo

🔗 [https://org-chart-generator-ashen.vercel.app/](https://org-chart-generator-ashen.vercel.app/)

---

## 📸 Project Preview

### Home Page

![Home Page](./screenshots/home-page.png)

### Wizard Flow

![Wizard Flow](./screenshots/wizard.png)

### Interactive Organization Chart

![Interactive Organization Chart](./screenshots/react-flow-preview.png)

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
- Company
- Employee Photos
- Excel
- Preview
- PDF
- Wizard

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
```

---

# 🏗️ Application Architecture

The application follows a feature-oriented frontend architecture designed to keep business functionality modular, reusable, and maintainable.

### High-Level Data Flow

```text
Excel File
    │
    ▼
SheetJS Parsing
    │
    ▼
Data Validation
    │
    ▼
Zod Validation
    │
    ▼
Application State
    │
    ▼
Zustand
    │
    ├───────────────┐
    ▼               ▼
React Components   Employee Data
    │               │
    ▼               ▼
React Flow      Organization
Visualization      Hierarchy
    │
    ▼
PDF Preview
    │
    ▼
html2canvas
    │
    ▼
jsPDF
    │
    ▼
Multi-Page PDF
```

---
# 🔄 How It Works

## Step 1 — Company Information

Users provide:

- Company name
- Company logo

The branding information is stored for use throughout the organization chart and PDF export.

---

## Step 2 — Employee Photos

Users can:

- Upload employee photos
- Upload multiple photos
- Replace existing photos
- Search uploaded photos

The application matches employee photos with employee records.

---

## Step 3 — Upload Excel File

Users upload an Excel file containing employee hierarchy information.

Supported formats:

- `.xlsx`
- `.xls`

### Required Columns

| Column | Description |
|---|---|
| No | Employee number |
| Name | Employee name |
| Reporting Name | Direct reporting manager |
| Designation | Employee designation |

The application parses and validates the Excel data before continuing to the next step.

---

## Step 4 — Review Data

Users can review:

- Company information
- Employee count
- Manager count
- Uploaded photos
- Missing photos
- Photo coverage
- Employee hierarchy

---

## Step 5 — Interactive Organization Chart

The validated employee relationships are transformed into an interactive organization chart using React Flow.

Users can:

- Zoom
- Pan
- Review reporting relationships
- Inspect the organization hierarchy

---

## Step 6 — PDF Preview

The application prepares the organization chart for PDF export and provides a preview before generating the final document.

Users can verify:

- Organization hierarchy
- Employee information
- Employee photos
- Company branding
- Page structure
- PDF layout

---

## Step 7 — Generate PDF

The application generates a high-resolution, multi-page A4 landscape PDF containing:

- Company branding
- Organization hierarchy
- Employee photos
- Page numbers
- Generation timestamp

The generated PDF can then be downloaded for printing or sharing.

---

# 📊 Dashboard Statistics

The application automatically calculates useful organization statistics, including:

- Total Employees
- Managers
- Departments
- Uploaded Photos
- Missing Photos
- Photo Coverage %

These statistics provide users with a quick overview of the imported organization data before generating the final organization chart.

### Statistics Overview

| Statistic | Description |
|---|---|
| Total Employees | Total employees imported from Excel |
| Managers | Employees with one or more direct reports |
| Departments | Department information derived from employee data |
| Uploaded Photos | Successfully matched employee photos |
| Missing Photos | Employees without an uploaded photo |
| Photo Coverage | Percentage of employees with photos |

---

# 🛠️ Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui

## State Management

- Zustand
- Zustand Persist

## Visualization

- React Flow

## Data Processing

- SheetJS (`xlsx`)

## Validation

- Zod

## PDF Generation

- jsPDF
- html2canvas

## Notifications

- Sonner

## Development Tools

- Git
- GitHub
- Visual Studio Code

---

# 📁 Project Structure

```text
src/
├── app/
│
├── components/
│
├── features/
│   ├── company/
│   ├── photos/
│   ├── excel/
│   ├── preview/
│   ├── pdf/
│   └── wizard/
│
│
├── services/
│
├── store/
│
├── types/
│
└── utils/
```

### Structure Philosophy

The project uses a feature-oriented structure so that functionality remains grouped by business responsibility instead of placing all components and logic into large shared folders.

For example:

```text
features/
├── company/
├── photos/
├── excel/
├── preview/
├── pdf/
└── wizard/
```

This approach makes the application easier to maintain and extend as new features are added.

---

# 🏢 Enterprise-Oriented Features

The project includes several patterns commonly used in enterprise frontend applications:

- Multi-step workflow
- Feature-based architecture
- Reusable components
- Persisted application state
- Drag-and-drop uploads
- Excel data processing
- Data validation
- Missing photo detection
- Interactive organization chart
- PDF preview
- Multi-page PDF generation
- A4 landscape export
- Automatic pagination
- Responsive design
- Dark mode support
- Strict TypeScript configuration

---

# 🎯 Project Highlights

This project demonstrates practical experience with:

- React component architecture
- Next.js application development
- TypeScript
- State management
- Data validation
- Excel data processing
- File handling
- Interactive data visualization
- PDF generation
- Responsive UI development
- Feature-based project organization
- Enterprise-oriented frontend architecture

---

# ⚙️ Installation

## Prerequisites

Make sure you have the following installed:

- Node.js
- npm

## Clone the Repository

```bash
git clone https://github.com/BhavikGohil/org-chart-generator.git
```

## Navigate to the Project

```bash
cd org-chart-generator
```

## Install Dependencies

```bash
npm install
```

## Start Development Server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

---
# 🧪 Available Scripts

## Development

Start the Next.js development server:

```bash
npm run dev
```

## Production Build

Create a production build:

```bash
npm run build
```

## Production Server

Start the production application:

```bash
npm run start
```

## Lint

Run ESLint checks:

```bash
npm run lint
```

---
# 🚧 Future Enhancements

Potential improvements include:

- Cloud-based employee photo storage using Azure Blob Storage
- Department-based filtering
- Searchable PDF export
- Multiple organization chart templates
- Employee directory export
- Role-Based Access Control (RBAC)
- Shareable PDF links
- Additional export formats
- Advanced organization chart customization

---
# 👨‍💻 Author

## Bhavik Gohil

**Senior Frontend Engineer**

React.js • Next.js • TypeScript • Enterprise Web Applications

### Areas of Expertise

- React.js
- Next.js
- TypeScript
- JavaScript
- Redux Toolkit
- REST API Integration
- Enterprise Dashboard Applications
- CRM & ERP Applications
- Responsive Web Development

### Profiles

- GitHub: https://github.com/BhavikGohil
- LinkedIn: https://www.linkedin.com/in/bhavik-gohil-390b8bb1/

---
# 📄 License

This project is licensed under the MIT License.
