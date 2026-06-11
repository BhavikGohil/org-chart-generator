import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export async function generatePdf(
  element: HTMLElement,
) {
  const dataUrl = await toPng(element, {
    quality: 1,
    pixelRatio: 2,
  });

  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a3",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  pdf.addImage(
    dataUrl,
    "PNG",
    0,
    0,
    pageWidth,
    pageHeight,
  );

  pdf.save("Organization-Chart.pdf");
}