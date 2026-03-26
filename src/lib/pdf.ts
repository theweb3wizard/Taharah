import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { Asset, Settings } from './types';
import type { UserOptions } from 'jspdf-autotable';

// Extend jsPDF with autoTable
interface jsPDFWithAutoTable extends jsPDF {
  autoTable: (options: UserOptions) => jsPDF;
}

// Color palette from globals.css (dark theme) -> converted to RGB
const colors = {
  background: [26, 26, 38],
  foreground: [250, 250, 250],
  primary: [206, 184, 242],
  muted: [161, 161, 170],
  border: [51, 51, 77],
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

export const generateZakatPDF = async (
    assets: Asset[],
    settings: Settings,
    nisab: number,
    totalZakatableAssets: number,
    zakatDue: number
) => {
    const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
    }) as jsPDFWithAutoTable;

    const pageHeight = doc.internal.pageSize.getHeight();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 15;

    // Background
    doc.setFillColor(colors.background[0], colors.background[1], colors.background[2]);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    let yPos = margin;

    // Header
    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.text('Taharah', margin, yPos);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(colors.muted[0], colors.muted[1], colors.muted[2]);
    doc.text('Zakat Calculation Report', margin, yPos + 7);
    yPos += 20;

    // Dates
    const today = new Date();
    const gregorianDate = today.toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
    const hijriDate = new Intl.DateTimeFormat('en-US-u-ca-islamic', {
        day: 'numeric', month: 'long', year: 'numeric'
    }).format(today);

    doc.setTextColor(colors.foreground[0], colors.foreground[1], colors.foreground[2]);
    doc.text(`Gregorian Date: ${gregorianDate}`, margin, yPos);
    doc.text(`Hijri Date: ${hijriDate}`, pageWidth - margin, yPos, { align: 'right' });
    yPos += 10;
    
    // Summary Section
    doc.setDrawColor(colors.border[0], colors.border[1], colors.border[2]);
    doc.line(margin, yPos, pageWidth - margin, yPos); // Separator
    yPos += 10;

    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(colors.foreground[0], colors.foreground[1], colors.foreground[2]);
    doc.text('Zakat Summary', margin, yPos);
    yPos += 8;

    const summaryData = [
      ['Fiqh School:', settings.fiqhSchool],
      ['Nisab Threshold:', formatCurrency(nisab)],
      ['Total Zakatable Assets:', formatCurrency(totalZakatableAssets)],
    ];

    summaryData.forEach(([label, value]) => {
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(colors.muted[0], colors.muted[1], colors.muted[2]);
        doc.text(label, margin, yPos);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(colors.foreground[0], colors.foreground[1], colors.foreground[2]);
        doc.text(value, pageWidth / 2, yPos);
        yPos += 7;
    });
    
    // Total Zakat Due (Highlighted)
    doc.setFillColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.roundedRect(margin, yPos, pageWidth - (margin * 2), 12, 3, 3, 'F');
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(colors.background[0], colors.background[1], colors.background[2]);
    doc.text('Total Zakat Due:', margin + 5, yPos + 8);
    doc.text(formatCurrency(zakatDue), pageWidth - margin - 5, yPos + 8, { align: 'right' });
    yPos += 22;


    // Asset Breakdown Table
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(colors.foreground[0], colors.foreground[1], colors.foreground[2]);
    doc.text('Asset Breakdown', margin, yPos);
    yPos += 8;

    const tableData = assets.map(asset => [
        asset.name,
        asset.category.charAt(0).toUpperCase() + asset.category.slice(1),
        formatCurrency(asset.value),
    ]);

    doc.autoTable({
        startY: yPos,
        head: [['Asset Name', 'Category', 'Value']],
        body: tableData,
        theme: 'grid',
        margin: { left: margin, right: margin },
        styles: {
            fillColor: colors.background,
            textColor: colors.foreground,
            lineColor: colors.border,
        },
        headStyles: {
            fillColor: colors.border,
            textColor: colors.primary,
            fontStyle: 'bold',
        },
        foot: [
            [{ content: 'Total Asset Value:', colSpan: 2, styles: { halign: 'right' }}, formatCurrency(assets.reduce((sum, a) => sum + a.value, 0)) ]
        ],
        footStyles: {
            fillColor: colors.border,
            textColor: colors.foreground,
            fontStyle: 'bold',
        },
        didDrawPage: (data) => {
            // Footer
            const footerY = pageHeight - margin + 5;
            doc.setFontSize(8);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(colors.muted[0], colors.muted[1], colors.muted[2]);
            doc.text(
                'This report was generated by Taharah. It is intended for personal record-keeping.',
                pageWidth / 2,
                footerY,
                { align: 'center' }
            );
            doc.text(
                'Please consult a qualified scholar for any specific religious inquiries.',
                pageWidth / 2,
                footerY + 4,
                { align: 'center' }
            );
        }
    });


    doc.save('Taharah-Zakat-Report.pdf');
};
