import { jsPDF } from 'jspdf'

export const generatePDF = (leftsidedata, rightsidedata, column2Data) => {
  const doc = new jsPDF()
  
  // Set monospaced font
  doc.setFont('courier')
  
  // Title
  doc.setFontSize(16)
  doc.text('Data Table', 105, 20, { align: 'center' })
  
  // Table settings
  const startY = 35
  const lineHeight = 8
  const col1X = 10  // First column (broader)
  const col2X = 140 // Second column
  const col1Width = 120// Broader first column
  
  // Table header
  doc.setFontSize(12)
  doc.setFont('courier', 'bold')
  doc.text('Combined Data', col1X, startY)
  doc.text('Status', col2X, startY)
  
  // Draw header line
  doc.setLineWidth(0.5)
  doc.line(col1X, startY + 2, 190, startY + 2)
  
  // Table rows
  doc.setFont('courier', 'normal')
  doc.setFontSize(10)
  
  // Process rows - combine left and right data
  const maxRows = Math.max(leftsidedata.length, rightsidedata.length)
  
  for (let i = 0; i < maxRows; i++) {
    const yPos = startY + 10 + (i * lineHeight)
    
    // First column: left[i] + "  " + right[i]
    let firstColText = ''
    if (i < leftsidedata.length && i < rightsidedata.length) {
      firstColText = leftsidedata[i] + '  ' + rightsidedata[i]
    } else if (i < leftsidedata.length) {
      firstColText = leftsidedata[i]
    } else if (i < rightsidedata.length) {
      firstColText = '  ' + rightsidedata[i]
    }
    
    // Wrap text if too long for first column
    const lines = doc.splitTextToSize(firstColText, col1Width)
    doc.text(lines, col1X, yPos)
    
    // Second column
    if (i < column2Data.length) {
      doc.text(column2Data[i], col2X, yPos)
    }
    
    // Draw row separator
    doc.line(col1X, yPos + 3, 190, yPos + 3)
  }
  
  // Save the PDF
  doc.save('table-data.pdf')
}

