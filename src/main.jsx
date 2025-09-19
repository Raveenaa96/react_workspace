import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EmployeeList } from './react-learnings/EmployeeList.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EmployeeList />
  </StrictMode>,
)
