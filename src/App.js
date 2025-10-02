import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import all screens
import Login from './screens/Login';
import Home from './screens/Home';
import InvestigationAgent from './screens/InvestigationAgent';
import UploadEvidence from './screens/UploadEvidence';
import QueryResults from './screens/QueryResults';
import DraftReport from './screens/DraftReport';
import ApprovalReview from './screens/ApprovalReview';
import ApprovalConfirmation from './screens/ApprovalConfirmation';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          
          {/* Junior Officer Routes */}
          <Route path="/junior/home" element={<Home userRole="junior" />} />
          <Route path="/junior/investigation" element={<InvestigationAgent />} />
          <Route path="/junior/dashboard" element={<Navigate to="/junior/home" replace />} />
          <Route path="/junior/upload" element={<UploadEvidence />} />
          <Route path="/junior/query" element={<QueryResults />} />
          <Route path="/junior/report/:id" element={<DraftReport />} />
          
          {/* Senior Approver Routes */}
          <Route path="/senior/home" element={<Home userRole="senior" />} />
          <Route path="/senior/dashboard" element={<Navigate to="/senior/home" replace />} />
          <Route path="/senior/review/:id" element={<ApprovalReview />} />
          <Route path="/senior/confirmation" element={<ApprovalConfirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;