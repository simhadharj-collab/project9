import React from 'react'
import AddMarks from './AddMarks'
import MarksList from './MarksList'

export default function App() {
  return (
    <div className='app-cointainer'>
    <h1>Marks Management System</h1>
    <AddMarks />
    <MarksList/>
    </div>
  )
}
