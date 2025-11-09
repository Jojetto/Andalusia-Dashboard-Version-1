import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { CheckCircle, AlertCircle, User, Calendar, Building, Activity, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { Case } from '../types/case';

interface AuditDashboardProps {
  cases: Case[];
  onApproveCase: (caseId: string) => void;
  onRequestClarification: (caseId: string, notes: string) => void;
}

export function AuditDashboard({ cases, onApproveCase, onRequestClarification }: AuditDashboardProps) {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [showClarificationDialog, setShowClarificationDialog] = useState(false);
  const [clarificationNotes, setClarificationNotes] = useState('');

  const auditCases = cases.filter(c => c.status === 'audit_review');

  const handleApprove = (caseItem: Case) => {
    onApproveCase(caseItem.id);
    toast.success('Case approved and sent to Insurance Company');
  };

  const handleRequestClarification = () => {
    if (!selectedCase || !clarificationNotes.trim()) {
      toast.error('Please provide clarification notes');
      return;
    }

    onRequestClarification(selectedCase.id, clarificationNotes);
    setShowClarificationDialog(false);
    setClarificationNotes('');
    setSelectedCase(null);
    toast.success('Clarification requested from Insurance Team');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 mb-2">Medical Audit Team Gate</h2>
        <p className="text-gray-600">Final review and approval of medical cases</p>
      </div>

      <div className="space-y-4">
        {auditCases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No cases pending audit</p>
            </CardContent>
          </Card>
        ) : (
          auditCases.map((caseItem) => (
            <Card key={caseItem.id} className="border-indigo-200 bg-indigo-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  <Badge className="bg-indigo-100 text-indigo-800">Audit Review</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  {/* Patient Information */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <User className="h-4 w-4 text-gray-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Patient</p>
                        <p className="text-gray-900">{caseItem.patient.name}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Calendar className="h-4 w-4 text-gray-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Age</p>
                        <p className="text-gray-900">{caseItem.patient.age} years</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Building className="h-4 w-4 text-gray-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Business Unit</p>
                        <p className="text-gray-900">{caseItem.patient.businessUnit}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Activity className="h-4 w-4 text-gray-500 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-600">Procedure</p>
                        <p className="text-gray-900">{caseItem.procedure.name}</p>
                      </div>
                    </div>
                  </div>

                  {/* Procedure Description */}
                  {caseItem.procedure.description && (
                    <div className="p-3 bg-white rounded border">
                      <p className="text-sm text-gray-600 mb-1">Procedure Description</p>
                      <p className="text-sm text-gray-900">{caseItem.procedure.description}</p>
                    </div>
                  )}

                  {/* Medical Codes */}
                  <div className="p-3 bg-white rounded border">
                    <p className="text-sm text-gray-600 mb-2">Final Medical Codes</p>
                    {caseItem.codes && caseItem.codes.map((code, idx) => (
                      <div key={idx} className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="bg-green-50 border-green-200">
                          {code.code}
                        </Badge>
                        <span className="text-sm text-gray-700">{code.description}</span>
                      </div>
                    ))}
                  </div>

                  {/* Insurance Team Notes */}
                  {caseItem.insuranceNotes && (
                    <div className="p-3 bg-white rounded border border-blue-200">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-blue-600" />
                        <p className="text-sm text-blue-600">Insurance Team Notes</p>
                      </div>
                      <p className="text-sm text-gray-900">{caseItem.insuranceNotes}</p>
                    </div>
                  )}

                  {/* Coding Team Notes */}
                  {caseItem.codingNotes && (
                    <div className="p-3 bg-white rounded border border-purple-200">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-4 w-4 text-purple-600" />
                        <p className="text-sm text-purple-600">Coding Team Notes</p>
                      </div>
                      <p className="text-sm text-gray-900">{caseItem.codingNotes}</p>
                    </div>
                  )}

                  {/* Report File */}
                  {caseItem.reportFileName && (
                    <div className="flex items-center gap-2 p-3 bg-white rounded border">
                      <FileText className="h-4 w-4 text-gray-600" />
                      <span className="text-sm text-gray-700">Report: {caseItem.reportFileName}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleApprove(caseItem)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve & Send to Insurance Company
                  </Button>
                  <Button 
                    onClick={() => {
                      setSelectedCase(caseItem);
                      setShowClarificationDialog(true);
                    }}
                    variant="outline"
                    className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50"
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Request Clarification
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Clarification Dialog */}
      <Dialog open={showClarificationDialog} onOpenChange={setShowClarificationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request Clarification</DialogTitle>
            <DialogDescription>
              Provide details about what needs clarification from the Insurance Team
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clarification">Clarification Notes</Label>
              <Textarea
                id="clarification"
                value={clarificationNotes}
                onChange={(e) => setClarificationNotes(e.target.value)}
                placeholder="What needs clarification or additional review?"
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowClarificationDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleRequestClarification} className="bg-orange-600 hover:bg-orange-700">
                Submit Request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}