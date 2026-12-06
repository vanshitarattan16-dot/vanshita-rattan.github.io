const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

async function generatePDF() {
  const htmlPath = path.join(__dirname, 'portfolio-print.html');
  const pdfPath = path.join(__dirname, 'Vanshita_Rattan_Portfolio.pdf');
  
  // Check if HTML file exists
  if (!fs.existsSync(htmlPath)) {
    console.error('❌ portfolio-print.html not found!');
    process.exit(1);
  }

  console.log('🚀 Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    
    // Set viewport for consistent rendering
    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });
    
    console.log('📄 Loading HTML...');
    await page.goto(`file://${htmlPath}`, { 
      waitUntil: 'networkidle0',
      timeout: 60000 
    });

    // Wait for fonts to load
    await page.evaluateHandle('document.fonts.ready');
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('🎨 Generating PDF...');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '20mm',
        right: '15mm',
        bottom: '20mm',
        left: '15mm'
      },
      preferCSSPageSize: true,
      displayHeaderFooter: false
    });

    console.log(`✅ PDF generated successfully!`);
    console.log(`📁 Location: ${pdfPath}`);
    
    // Get file size
    const stats = fs.statSync(pdfPath);
    console.log(`📊 Size: ${(stats.size / 1024).toFixed(1)} KB`);

  } catch (error) {
    console.error('❌ Error generating PDF:', error.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

generatePDF();