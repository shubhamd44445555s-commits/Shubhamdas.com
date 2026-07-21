export const runtime = "nodejs";

export async function GET() {
  const pdf = createSampleAuditPdf();

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=shubham-das-sample-audit.pdf"
    }
  });
}

function createSampleAuditPdf() {
  const content = [
    "BT",
    "/F1 22 Tf",
    "72 720 Td",
    `(${escapePdfText("Shubham Das - Sample Audit Placeholder")}) Tj`,
    "/F1 12 Tf",
    "0 -36 Td",
    `(${escapePdfText("This downloadable placeholder confirms the website download flow.")}) Tj`,
    "0 -22 Td",
    `(${escapePdfText("Replace it with the final branded PDF sample when ready.")}) Tj`,
    "0 -36 Td",
    `(${escapePdfText("Demonstration Audit: FlowPilot")}) Tj`,
    "0 -22 Td",
    `(${escapePdfText("Overall score: 7.4/10. Findings: 3 high, 7 medium, 8 low.")}) Tj`,
    "0 -36 Td",
    `(${escapePdfText("Contact: contact@shubhamdas.com")}) Tj`,
    "ET"
  ].join("\n");

  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "latin1"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  pdf += offsets.map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
  pdf += `startxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "latin1");
}

function escapePdfText(text: string) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
