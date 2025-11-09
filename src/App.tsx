import { useState, useEffect } from 'react';
import { Card } from './components/ui/card';
import { NotificationBanner } from './components/NotificationBanner';
import { SurgeonDashboard } from './components/SurgeonDashboard';
import { InsuranceDashboard } from './components/InsuranceDashboard';
import { CodingDashboard } from './components/CodingDashboard';
import { AuditDashboard } from './components/AuditDashboard';
import { SharedReportPanel } from './components/SharedReportPanel';
import { CaseHistoryLog } from './components/CaseHistoryLog';
import { CompletedCasesPanel } from './components/CompletedCasesPanel';
import { Toaster } from './components/ui/sonner';
import { Stethoscope, Shield, Code, ClipboardCheck } from 'lucide-react';
import type { Case, MedicalCode } from './types/case';
import andalusiaLogo from 'figma:asset/4c998d7e34a64013c74927a17c10e37ec88a181f.png';

type ActiveView = 'surgeon' | 'insurance' | 'coding' | 'audit';

export default function App() {
  const [cases, setCases] = useState<Case[]>([]);
  const [selectedCaseForHistory, setSelectedCaseForHistory] = useState<Case | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('surgeon');
  const [notifications, setNotifications] = useState<{
    surgeon: boolean;
    insurance: boolean;
    coding: boolean;
    audit: boolean;
    data: Case | null;
  }>({
    surgeon: false,
    insurance: false,
    coding: false,
    audit: false,
    data: null,
  });

  // Auto-select most recent case for history
  useEffect(() => {
    if (cases.length > 0 && !selectedCaseForHistory) {
      setSelectedCaseForHistory(cases[cases.length - 1]);
    }
  }, [cases, selectedCaseForHistory]);

  const addHistoryEntry = (caseId: string, actor: string, action: string, notes?: string) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              history: [
                ...c.history,
                {
                  timestamp: new Date(),
                  actor,
                  action,
                  notes,
                },
              ],
            }
          : c
      )
    );
  };

  const showNotifications = (caseData: Case) => {
    setNotifications({
      surgeon: true,
      insurance: true,
      coding: true,
      audit: true,
      data: caseData,
    });

    // Auto-hide notifications after 5 seconds
    setTimeout(() => {
      setNotifications({
        surgeon: false,
        insurance: false,
        coding: false,
        audit: false,
        data: null,
      });
    }, 5000);
  };

  const handleUploadReport = (newCase: Case) => {
    setCases([...cases, newCase]);
    setSelectedCaseForHistory(newCase);
    showNotifications(newCase);
  };

  const handleMarkReceived = (caseId: string, codes: MedicalCode[]) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'coding' as const,
              codes,
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Insurance Team', 'Marked as received and converted to medical codes');
    addHistoryEntry(caseId, 'Insurance Team', 'Forwarded to Medical Coding Team');
  };

  const handleOptimizeCodes = (caseId: string, codes: MedicalCode[], notes: string) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'insurance_review' as const,
              codes,
              codingNotes: notes,
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Coding Team', 'Optimized medical codes', notes);
    addHistoryEntry(caseId, 'Coding Team', 'Forwarded back to Insurance Team for review');
  };

  const handleInsuranceApprove = (caseId: string) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'audit_review' as const,
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Insurance Team', 'Approved codes and forwarded to Medical Audit Team');
  };

  const handleInsuranceReject = (caseId: string, comments: string) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'coding' as const,
              insuranceNotes: comments,
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Insurance Team', 'Rejected and sent back to Coding Team', comments);
  };

  const handleAuditApprove = (caseId: string) => {
    const caseData = cases.find(c => c.id === caseId);
    
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'completed' as const,
              completedAt: new Date(),
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Medical Audit Team', 'Approved case');
    addHistoryEntry(caseId, 'System', 'Notification sent to Insurance Company', 
      `Patient: ${caseData?.patient.name}, Age: ${caseData?.patient.age}, Procedure: ${caseData?.procedure.name}`);
  };

  const handleAuditRequestClarification = (caseId: string, notes: string) => {
    setCases(prevCases =>
      prevCases.map(c =>
        c.id === caseId
          ? {
              ...c,
              status: 'insurance_review' as const,
              auditNotes: notes,
            }
          : c
      )
    );
    addHistoryEntry(caseId, 'Medical Audit Team', 'Requested clarification from Insurance Team', notes);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Toaster />
      
      {/* Notifications */}
      {notifications.data && (
        <>
          <NotificationBanner
            show={notifications.surgeon}
            onClose={() => setNotifications(prev => ({ ...prev, surgeon: false }))}
            patientName={notifications.data.patient.name}
            age={notifications.data.patient.age}
            businessUnit={notifications.data.patient.businessUnit}
            procedure={notifications.data.procedure.name}
            role="Surgeon"
          />
          <NotificationBanner
            show={notifications.insurance}
            onClose={() => setNotifications(prev => ({ ...prev, insurance: false }))}
            patientName={notifications.data.patient.name}
            age={notifications.data.patient.age}
            businessUnit={notifications.data.patient.businessUnit}
            procedure={notifications.data.procedure.name}
            role="Insurance Team"
          />
          <NotificationBanner
            show={notifications.coding}
            onClose={() => setNotifications(prev => ({ ...prev, coding: false }))}
            patientName={notifications.data.patient.name}
            age={notifications.data.patient.age}
            businessUnit={notifications.data.patient.businessUnit}
            procedure={notifications.data.procedure.name}
            role="Coding Team"
          />
          <NotificationBanner
            show={notifications.audit}
            onClose={() => setNotifications(prev => ({ ...prev, audit: false }))}
            patientName={notifications.data.patient.name}
            age={notifications.data.patient.age}
            businessUnit={notifications.data.patient.businessUnit}
            procedure={notifications.data.procedure.name}
            role="Audit Team"
          />
        </>
      )}

      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 min-h-screen">
        <div className="p-6">
          <img src={andalusiaLogo} alt="Andalusia Hospital" className="w-full h-auto mb-4" />
          <p className="text-gray-500 text-sm">Code Optimization</p>
        </div>
        
        <nav className="px-3 space-y-1">
          <button
            onClick={() => setActiveView('surgeon')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeView === 'surgeon'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Stethoscope className="h-5 w-5" />
            <span>Surgeon Gate</span>
          </button>
          
          <button
            onClick={() => setActiveView('insurance')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeView === 'insurance'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Shield className="h-5 w-5" />
            <span>Insurance Gate</span>
          </button>
          
          <button
            onClick={() => setActiveView('coding')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeView === 'coding'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Code className="h-5 w-5" />
            <span>Coding Gate</span>
          </button>
          
          <button
            onClick={() => setActiveView('audit')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              activeView === 'audit'
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <ClipboardCheck className="h-5 w-5" />
            <span>Audit Gate</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div>
              <h1 className="text-gray-900 mb-2">Medical Report Workflow System</h1>
              <p className="text-gray-600">
                Collaborative platform for surgeons, insurance, coding, and audit teams
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {/* Main Content - 2 columns */}
              <div className="col-span-2 space-y-6">
                <Card className="p-6">
                  {activeView === 'surgeon' && (
                    <SurgeonDashboard onUploadReport={handleUploadReport} />
                  )}
                  
                  {activeView === 'insurance' && (
                    <InsuranceDashboard
                      cases={cases}
                      onMarkReceived={handleMarkReceived}
                      onApproveCase={handleInsuranceApprove}
                      onRejectCase={handleInsuranceReject}
                    />
                  )}
                  
                  {activeView === 'coding' && (
                    <CodingDashboard
                      cases={cases}
                      onOptimizeCodes={handleOptimizeCodes}
                    />
                  )}
                  
                  {activeView === 'audit' && (
                    <AuditDashboard
                      cases={cases}
                      onApproveCase={handleAuditApprove}
                      onRequestClarification={handleAuditRequestClarification}
                    />
                  )}
                </Card>

                <SharedReportPanel cases={cases} />
                <CompletedCasesPanel cases={cases} />
              </div>

              {/* Sidebar - 1 column */}
              <div className="col-span-1">
                <div className="sticky top-6">
                  <CaseHistoryLog selectedCase={selectedCaseForHistory} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}