import { NextResponse } from 'next/server'
import { personalInfo, experiences, skills, projects } from '@/data/content'

export async function GET() {
  try {
    // Return HTML that will generate PDF client-side and download immediately
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Generating CV...</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>
</head>
<body>
  <script>
    window.jsPDF = window.jspdf.jsPDF;

    // Generate QR Code
    function generateQRCode() {
      const qr = qrcode(0, 'M');
      qr.addData('https://muhammadsuhail.cv/verify');
      qr.make();
      return qr.createDataURL(3);
    }

    // Generate PDF immediately
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 15;
    const contentWidth = pageWidth - (margin * 2);
    
    // Colors
    const purple = [102, 126, 234];
    const darkPurple = [118, 75, 162];
    const green = [34, 197, 94];
    
    let y = 15;
    
    // ========== PAGE 1 ==========
    
    // Header - Purple gradient box
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(0, 0, pageWidth, 45, 'F');
    
    // Name
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('MUHAMMAD SUHAIL SHAIKH', pageWidth/2, 15, { align: 'center' });
    
    // Title - smaller
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Full-Stack Developer | AI & Agentic Systems Builder | BSN Nursing Student', pageWidth/2, 23, { align: 'center' });
    doc.text('Reporting Officer (YLP 2.0) | Badin, Sindh, Pakistan', pageWidth/2, 29, { align: 'center' });
    
    // Contact - compact with text labels
    doc.setFontSize(8);
    doc.text('Email: mmuhammadsuhail234@gmail.com  |  Phone: +92 317 1207940  |  Web: muhammadsuhail.cv', pageWidth/2, 37, { align: 'center' });
    
    y = 52;
    
    // Professional Summary - compact
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('PROFESSIONAL SUMMARY', margin + 2, y + 4);
    
    y += 9;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    const summary = doc.splitTextToSize('Full-stack developer, AI builder, and youth leadership coordinator at Combine Foundation (YLP 2.0). Technical expertise in Next.js, TypeScript, Python, FastAPI, SQLModel, PostgreSQL, and Gemini/agentic workflows. BSN student at BINAHS (LUMHS-affiliated).', contentWidth);
    summary.forEach(line => {
      doc.text(line, margin, y);
      y += 3.5;
    });
    
    y += 2;
    
    // Skills - 2 column compact
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('TECHNICAL SKILLS', margin + 2, y + 4);
    
    y += 9;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(8);
    
    const col1X = margin;
    const col2X = pageWidth/2 + 5;
    
    doc.setFont('helvetica', 'bold');
    doc.text('Frontend:', col1X, y);
    doc.setFont('helvetica', 'normal');
    doc.text('Next.js, React, TypeScript, Tailwind CSS', col1X + 20, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('Backend:', col2X, y);
    doc.setFont('helvetica', 'normal');
    doc.text('Python, FastAPI, SQLModel, Node.js', col2X + 18, y);
    y += 4;
    
    doc.setFont('helvetica', 'bold');
    doc.text('Database:', col1X, y);
    doc.setFont('helvetica', 'normal');
    doc.text('PostgreSQL, MongoDB', col1X + 20, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('Tools:', col2X, y);
    doc.setFont('helvetica', 'normal');
    doc.text('Git, Vercel, Gemini API, Kiro IDE', col2X + 18, y);
    
    y += 6;
    
    // Experience - compact
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('EXPERIENCE', margin + 2, y + 4);
    
    y += 9;
    
    // 1. Reporting Officer
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Reporting Officer (YLP 2.0)', margin, y);
    
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'italic');
    doc.text('Combine Foundation | Aug 5, 2026 - Present', margin, y + 3.5);
    
    y += 7;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const exp1 = [
      '• Supervise university Youth Leaders across multiple campuses',
      '• Conduct volunteer onboarding sessions and candidate interviews',
      '• Track program deliverables and prepare progress reports',
      '• Coordinate with partner institutions for outreach and engagement'
    ];
    exp1.forEach(point => {
      doc.text(point, margin + 2, y);
      y += 3.2;
    });
    
    y += 2;
    
    // 2. Youth Leader
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Youth Leader (YLP 1.0)', margin, y);
    
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'italic');
    doc.text('Combine Foundation | Jan-Aug 2026 (Graduated Aug 14, 2026)', margin, y + 3.5);
    
    y += 7;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const exp2 = [
      '• Completed 6-month YLP 1.0 curriculum and graduated August 14, 2026',
      '• Organised and hosted "Digital Health and Leadership" webinar (Apr 15, 2026)',
      '• Served as speaker on nursing, digital health, and leadership',
      '• Issued 21 e-certificates to webinar participants'
    ];
    exp2.forEach(point => {
      doc.text(point, margin + 2, y);
      y += 3.2;
    });
    
    y += 2;
    
    // 3. Warehouse Assistant
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Warehouse Assistant', margin, y);
    
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'italic');
    doc.text('The Indus Hospital, Badin | Dec 2024 - Oct 2025', margin, y + 3.5);
    
    y += 7;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const exp3 = [
      '• Managed healthcare supply and logistics operations',
      '• Applied computer information systems to track inventory and orders'
    ];
    exp3.forEach(point => {
      doc.text(point, margin + 2, y);
      y += 3.2;
    });
    
    y += 3;
    
    // Education - compact
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('EDUCATION', margin + 2, y + 4);
    
    y += 9;
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('AI Engineering & Full-Stack Development', margin, y);
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'italic');
    doc.text('GIAIC / Panaversity AI Agent Factory | Feb 2024 - Jul 2026', margin, y + 3.5);
    
    y += 7;
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('BSN Generic (4th Semester)', margin, y);
    doc.setTextColor(100, 100, 100);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'italic');
    doc.text('BINAHS (LUMHS-affiliated) | Apr 2025 - Present', margin, y + 3.5);
    
    y += 9;
    
    // Footer with QR Code - bottom of page 1
    const footerY = pageHeight - 25;
    
    // Light background
    doc.setFillColor(250, 250, 250);
    doc.rect(0, footerY, pageWidth, 25, 'F');
    
    // QR Code
    const qrDataURL = generateQRCode();
    doc.addImage(qrDataURL, 'PNG', margin, footerY + 3, 18, 18);
    
    // Footer text
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('Scan to Verify', margin + 22, footerY + 8);
    
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('Visit muhammadsuhail.cv/verify', margin + 22, footerY + 12);
    doc.text('Generated: ' + new Date().toLocaleDateString(), margin + 22, footerY + 16);
    
    // Social links - right side
    doc.setFontSize(7);
    doc.text('LinkedIn: muhammad-suhail-shaikh-1866ab275', pageWidth - margin - 70, footerY + 8);
    doc.text('GitHub: github.com/Suhailshaikh218', pageWidth - margin - 70, footerY + 12);
    doc.text('Email: mmuhammadsuhail234@gmail.com', pageWidth - margin - 70, footerY + 16);
    
    // ========== PAGE 2 ==========
    
    doc.addPage();
    y = 15;
    
    // Projects
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('FEATURED PROJECTS', margin + 2, y + 4);
    
    y += 9;
    
    // Project 1: E-Shifa AI
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('E-Shifa AI', margin, y);
    
    y += 4;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const proj1Desc = doc.splitTextToSize('Multi-lingual AI-operated healthcare triage, nurse dispatch, and clinical workflow platform. Built with Next.js, FastAPI, SQLModel, PostgreSQL, and Gemini API. 43 structured specifications developed in Kiro IDE.', contentWidth - 4);
    proj1Desc.forEach(line => {
      doc.text(line, margin, y);
      y += 3.2;
    });
    doc.setTextColor(green[0], green[1], green[2]);
    doc.setFont('helvetica', 'italic');
    doc.text('Award: Shell Tameer Awards 2026 - Technology Innovation', margin, y);
    
    y += 5;
    
    // Project 2: National Mart
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('National Mart', margin, y);
    
    y += 4;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const proj2Desc = doc.splitTextToSize('Full-stack e-commerce platform with Google Gemini 2.5 Flash AI integration. Features product catalogue, cart/checkout, order management, admin dashboard, and AI-powered recommendations. Built for AI Seekho 2026.', contentWidth - 4);
    proj2Desc.forEach(line => {
      doc.text(line, margin, y);
      y += 3.2;
    });
    doc.text('Live: nationalmart.vercel.app', margin, y);
    
    y += 5;
    
    // Project 3: YLP 2.0 Hub
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('YLP 2.0 Instagram Spotlight Hub', margin, y);
    
    y += 4;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const proj3Desc = doc.splitTextToSize('Social media coordination and content management hub for Combine Foundation YLP 2.0 campus outreach. Aggregates Instagram content, tracks engagement, and surfaces Youth Leader milestones for reporting.', contentWidth - 4);
    proj3Desc.forEach(line => {
      doc.text(line, margin, y);
      y += 3.2;
    });
    
    y += 5;
    
    // Project 4: NHS E-book
    doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('NHS-Related Digital PDF E-book', margin, y);
    
    y += 4;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    const proj4Desc = doc.splitTextToSize('Comprehensive digital PDF e-book covering NHS-related topics with custom-designed cover artwork. Educational resource for nursing students and healthcare professionals.', contentWidth - 4);
    proj4Desc.forEach(line => {
      doc.text(line, margin, y);
      y += 3.2;
    });
    
    y += 5;
    
    // Certifications & Awards
    doc.setFillColor(purple[0], purple[1], purple[2]);
    doc.rect(margin, y, contentWidth, 6, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('CERTIFICATIONS & AWARDS', margin + 2, y + 4);
    
    y += 9;
    doc.setTextColor(40, 40, 40);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    
    const certs = [
      'Official Appointment Letter - Reporting Officer (YLP 2.0) | Combine Foundation | Aug 5, 2026',
      'Experience Letter - Youth Leader (YLP 1.0) | Combine Foundation | Aug 2026',
      'Recommendation Letter | Combine Foundation (Muhammad Umar, Project Coordinator) | Apr 25, 2026',
      'Webinar Organiser & Speaker - Digital Health and Leadership | Combine Foundation | Apr 15, 2026',
      'PITP Phase-II Certified Web Developer (12 Jan - 6 Mar 2026) | MUET | Mar 2026',
      'DigiSkills.pk Freelancing Certification (DSTP 3.0 Batch 02) | DigiSkills.pk | Mar 2026',
      'Certificate of Leadership, 6-Month Youth Leadership Program | Combine Foundation | 2026'
    ];
    
    certs.forEach(cert => {
      const certLines = doc.splitTextToSize(cert, contentWidth - 4);
      certLines.forEach(line => {
        doc.text('• ' + line, margin, y);
        y += 3.2;
      });
    });
    
    y += 3;
    
    // Footer with QR Code - bottom of page 2
    const footerY2 = pageHeight - 25;
    
    // Light background
    doc.setFillColor(250, 250, 250);
    doc.rect(0, footerY2, pageWidth, 25, 'F');
    
    // QR Code
    doc.addImage(qrDataURL, 'PNG', margin, footerY2 + 3, 18, 18);
    
    // Footer text
    doc.setTextColor(60, 60, 60);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('Scan to Verify', margin + 22, footerY2 + 8);
    
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text('Visit muhammadsuhail.cv/verify', margin + 22, footerY2 + 12);
    doc.text('Generated: ' + new Date().toLocaleDateString(), margin + 22, footerY2 + 16);
    
    // Social links - right side (without emojis)
    doc.setFontSize(7);
    doc.text('LinkedIn: muhammad-suhail-shaikh-1866ab275', pageWidth - margin - 70, footerY2 + 8);
    doc.text('GitHub: github.com/Suhailshaikh218', pageWidth - margin - 70, footerY2 + 12);
    doc.text('Email: mmuhammadsuhail234@gmail.com', pageWidth - margin - 70, footerY2 + 16);
    
    // Save and close
    doc.save('Muhammad_Suhail_Shaikh_CV.pdf');
    window.close();
  </script>
</body>
</html>
    `;

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    });
  } catch (error) {
    console.error('CV generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate CV' },
      { status: 500 }
    );
  }
}
