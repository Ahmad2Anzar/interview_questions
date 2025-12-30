import { generatePDF } from './generatePDF'
import './App.css'

function App() {
  // Left side data (5 elements) - varying lengths
  const leftsidedata = [
    'name : anzar ahmad',
    'age : 25',
    'email : anzar.ahmad@example.com',
    'phone : 123',
    'address : 123 main street'
  ]

  // Right side data (6 elements) - varying lengths
  const rightsidedata = [
    'education : bscs',
    'experience : 1 year',
    'skills : react',
    'projects : project 1, project 2, project 3',
    'certificates : certificate 1',
    'active'
  ]

  // Dummy data for second column
  const column2Data = ['Status A', 'Status B', 'Status C', 'Status D', 'Status E', 'Status F']

  const handleGeneratePDF = () => {
    generatePDF(leftsidedata, rightsidedata, column2Data)
  }

  return (
    <>
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>PDF Generator</h1>
        <button 
          onClick={handleGeneratePDF}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginTop: '20px'
          }}
        >
          Download PDF
        </button>
      </div>
    </>
  )
}

export default App
