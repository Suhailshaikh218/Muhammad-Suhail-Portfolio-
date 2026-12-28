import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Return HTML page that generates PDF on client side
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Generating CV...</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: Arial, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }
    .container {
      text-center;
    }
    .loader {
      border: 4px solid rgba(255,255,255,0.3);
      border-top: 4px solid white;
      border-radius: 50%;
      width: 50px;
      height: 50px;
      animation: spin 1s linear infinite;
      margin: 20px auto;
    }
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Generating Your CV...</h1>
    <div class="loader"></div>
    <p>Please wait, your professional CV is being created.</p>
  </div>

  <script>
    window.jsPDF = window.jspdf.jsPDF;

    // Generate QR Code
    function generateQRCode() {
      const qr = qrcode(0, 'M');
      qr.addData('https://muhammadsuhail.cv/verify');
      qr.make();
      return qr.createDataURL(4, 0);
    }

    // Generate PDF
    function generatePDF() {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;
      const pageHeight = doc.internal.pageSize.height;
      
      // Brand Colors
      const purple = [102, 126, 234];
      const darkPurple = [118, 75, 162];
      const lightGray = [245, 245, 245];
      const darkGray = [51, 51, 51];
      
      // Header Background - Purple Gradient
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(0, 0, pageWidth, 50, 'F');
      
      // Name
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('MUHAMMAD SUHAIL SHAIKH', pageWidth/2, 20, { align: 'center' });
      
      // Title
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      doc.text('Full-Stack Developer | AI & Agentic Systems Builder | BSN Nursing Student', pageWidth/2, 28, { align: 'center' });
      doc.text('Reporting Officer (YLP 2.0) | Badin, Sindh, Pakistan', pageWidth/2, 35, { align: 'center' });
      
      // Contact Bar
      doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.rect(0, 50, pageWidth, 12, 'F');
      
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      const contactY = 57;
      doc.text('📧 mmuhammadsuhail234@gmail.com', 15, contactY);
      doc.text('📱 +92 317 1207940', 90, contactY);
      doc.text('🌐 muhammadsuhail.cv', 155, contactY);
      
      let yPos = 72;
      
      // Professional Summary
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL SUMMARY', 15, yPos + 5.5);
      
      yPos += 12;
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      const summary = doc.splitTextToSize(
        'Full-stack web developer, AI builder, nursing student, and youth leadership coordinator. Currently serving as Reporting Officer at Combine Foundation for YLP 2.0, overseeing project deliverables and supervising university Youth Leaders. Technical foundation in Next.js, TypeScript, Python, FastAPI, and Gemini/agentic workflows.',
        180
      );
      summary.forEach(line => {
        doc.text(line, 15, yPos);
        yPos += 5;
      });
      
      yPos += 3;
      
      // Technical Skills
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('TECHNICAL SKILLS', 15, yPos + 5.5);
      
      yPos += 12;
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      
      const skills = [
        { title: 'Frontend:', items: 'Next.js, React, TypeScript, Tailwind CSS, HTML5/CSS3, JavaScript' },
        { title: 'Backend:', items: 'Python, FastAPI, SQLModel, Node.js, REST APIs' },
        { title: 'Database:', items: 'PostgreSQL, MongoDB, Firebase' },
        { title: 'Tools:', items: 'Git/GitHub, Vercel, Kiro IDE, Gemini API, Postman, Figma' }
      ];
      
      skills.forEach(skill => {
        doc.setFont('helvetica', 'bold');
        doc.text(skill.title, 15, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(skill.items, 40, yPos);
        yPos += 5;
      });
      
      yPos += 3;
      
      // Professional Experience
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('PROFESSIONAL EXPERIENCE', 15, yPos + 5.5);
      
      yPos += 12;
      
      // Experience 1
      doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Reporting Officer (YLP 2.0)', 15, yPos);
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'italic');
      doc.text('Combine Foundation | Aug 2026 - Present', 15, yPos + 5);
      doc.setFont('helvetica', 'normal');
      yPos += 10;
      
      const exp1 = [
        '• Supervise university Youth Leaders across multiple campuses',
        '• Conduct volunteer onboarding sessions and candidate interviews',
        '• Track program deliverables and prepare progress reports'
      ];
      exp1.forEach(point => {
        doc.text(point, 20, yPos);
        yPos += 4.5;
      });
      
      yPos += 2;
      
      // Experience 2
      doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Youth Leader (YLP 1.0)', 15, yPos);
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'italic');
      doc.text('Combine Foundation | Jan - Aug 2026 (Graduated Aug 14)', 15, yPos + 5);
      doc.setFont('helvetica', 'normal');
      yPos += 10;
      
      const exp2 = [
        '• Organised "Digital Health and Leadership" webinar (Apr 15, 2026)',
        '• Issued 21 e-certificates to participants',
        '• Facilitated community outreach and campus engagement'
      ];
      exp2.forEach(point => {
        doc.text(point, 20, yPos);
        yPos += 4.5;
      });
      
      // Page 2
      doc.addPage();
      yPos = 20;
      
      // Education
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('EDUCATION', 15, yPos + 5.5);
      
      yPos += 12;
      
      // Education entries
      const education = [
        {
          degree: 'AI Engineering & Full-Stack Development',
          school: 'Governor Sindh Initiative for GenAI (GIAIC) / Panaversity',
          date: 'Feb 2024 - Jul 2026 (Continuing Q5)',
          points: ['Next.js, TypeScript, React, Python, FastAPI, Gemini API']
        },
        {
          degree: 'Bachelor of Science in Nursing (BSN Generic)',
          school: 'BINAHS (LUMHS-affiliated)',
          date: 'Apr 2025 - Present (4th Semester)',
          points: ['Medical-surgical nursing, Clinical care, OT Technician background']
        }
      ];
      
      education.forEach(edu => {
        doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(edu.degree, 15, yPos);
        doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.text(edu.school + ' | ' + edu.date, 15, yPos + 5);
        doc.setFont('helvetica', 'normal');
        yPos += 10;
        edu.points.forEach(point => {
          doc.text('• ' + point, 20, yPos);
          yPos += 4.5;
        });
        yPos += 2;
      });
      
      yPos += 3;
      
      // Featured Projects
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('FEATURED PROJECTS', 15, yPos + 5.5);
      
      yPos += 12;
      
      const projects = [
        {
          name: 'E-Shifa AI',
          desc: 'Multi-lingual AI healthcare triage platform (Next.js, FastAPI, Gemini API)',
          award: '🏆 Shell Tameer Awards 2026 - Technology Innovation'
        },
        {
          name: 'National Mart',
          desc: 'AI-powered e-commerce platform (Next.js, PostgreSQL, Gemini 2.5 Flash)',
          award: '🌐 Live: nationalmart.vercel.app'
        }
      ];
      
      projects.forEach(proj => {
        doc.setTextColor(darkPurple[0], darkPurple[1], darkPurple[2]);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text(proj.name, 15, yPos);
        doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        yPos += 5;
        const descLines = doc.splitTextToSize(proj.desc, 170);
        descLines.forEach(line => {
          doc.text(line, 20, yPos);
          yPos += 4;
        });
        if (proj.award) {
          doc.setFont('helvetica', 'italic');
          doc.text(proj.award, 20, yPos);
          yPos += 5;
          doc.setFont('helvetica', 'normal');
        }
        yPos += 2;
      });
      
      yPos += 3;
      
      // Certifications
      doc.setFillColor(purple[0], purple[1], purple[2]);
      doc.rect(10, yPos, 190, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('CERTIFICATIONS & AWARDS', 15, yPos + 5.5);
      
      yPos += 12;
      
      const certs = [
        'Official Appointment Letter - Reporting Officer (YLP 2.0) - Combine Foundation',
        'AI Seekho 2026 Certificate - Google',
        'PITP Phase-II Certified Web Developer - MUET',
        'DigiSkills.pk Certification (DSTP 3.0)',
        'Webinar Organiser & Speaker - Digital Health and Leadership (21 e-certificates issued)'
      ];
      
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      
      certs.forEach(cert => {
        doc.text('✓ ' + cert, 15, yPos);
        yPos += 5;
      });
      
      // Footer with QR Code
      const footerY = pageHeight - 35;
      
      // Footer background
      doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.rect(0, footerY, pageWidth, 35, 'F');
      
      // QR Code
      const qrDataURL = generateQRCode();
      doc.addImage(qrDataURL, 'PNG', 15, footerY + 5, 25, 25);
      
      // Footer text
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Scan to Verify', 45, footerY + 12);
      
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('Visit muhammadsuhail.cv/verify to verify this CV', 45, footerY + 18);
      doc.text('Generated: ' + new Date().toLocaleDateString('en-US'), 45, footerY + 24);
      
      // Social Links
      doc.setFontSize(8);
      doc.text('🔗 LinkedIn: muhammad-suhail-shaikh-1866ab275', 115, footerY + 12);
      doc.text('💻 GitHub: github.com/Suhailshaikh218', 115, footerY + 18);
      doc.text('📧 mmuhammadsuhail234@gmail.com', 115, footerY + 24);
      
      // Save PDF
      doc.save('Muhammad_Suhail_Shaikh_CV.pdf');
      
      // Show success message
      document.body.innerHTML = '<div class="container"><h1>✓ CV Downloaded!</h1><p>Your professional CV has been downloaded successfully.</p><p><a href="/" style="color: white; text-decoration: underline;">← Back to Portfolio</a></p></div>';
    }

    // Generate PDF after page loads
    setTimeout(generatePDF, 1000);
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
