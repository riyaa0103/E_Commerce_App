import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

export const generateCertificate = (studentName, courseTitle) => {
  const certificatesDir = path.join(process.cwd(), "certificates");

  // Ensure folder exists
  if (!fs.existsSync(certificatesDir)) {
    fs.mkdirSync(certificatesDir);
  }

  const filePath = path.join(certificatesDir, `${studentName}-${courseTitle}.pdf`);

  const doc = new PDFDocument({
    size: "A4",
    margin: 50
  });

  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(26).text("Certificate of Completion", { align: "center" });
  doc.moveDown();
  doc.fontSize(20).text("This is to certify that", { align: "center" });
  doc.moveDown();
  doc.fontSize(24).text(studentName, { align: "center", underline: true });
  doc.moveDown();
  doc.fontSize(20).text("has successfully completed the course", { align: "center" });
  doc.moveDown();
  doc.fontSize(22).text(courseTitle, { align: "center", underline: true });
  doc.moveDown(2);
  doc.fontSize(16).text(`Date: ${new Date().toLocaleDateString()}`, { align: "right" });

  doc.end();

  return filePath; // path of the generated PDF
};
