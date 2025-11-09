import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { CheckCircle, XCircle, FileCheck, User, Calendar, Building, Activity } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { Case, MedicalCode } from '../types/case';

interface InsuranceDashboardProps {
  cases: Case[];
  onMarkReceived: (caseId: string, codes: MedicalCode[]) => void;
  onApproveCase: (caseId: string) => void;
  onRejectCase: (caseId: string, comments: string) => void;
}

export function InsuranceDashboard({ 
  cases, 
  onMarkReceived, 
  onApproveCase,
  onRejectCase 
}: InsuranceDashboardProps) {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectComments, setRejectComments] = useState('');

  const newCases = cases.filter(c => c.status === 'uploaded');
  const reviewCases = cases.filter(c => c.status === 'insurance_review');

  const handleReceiveCase = (caseItem: Case) => {
    // Generate standard medical codes
    const standardCodes: MedicalCode[] = [
      { code: '99213', description: 'Office/outpatient visit, established patient' },
      { code: '29881', description: 'Arthroscopy, knee, surgical' },
    ];

    onMarkReceived(caseItem.id, standardCodes);
    toast.success('Case received and converted to medical codes');
  };

  const handleApprove = (caseItem: Case) => {
    onApproveCase(caseItem.id);
    toast.success('Case approved and forwarded to Medical Audit');
  };

  const handleReject = () => {
    if (!selectedCase || !rejectComments.trim()) {
      toast.error('Please provide rejection comments');
      return;
    }

    onRejectCase(selectedCase.id, rejectComments);
    setShowRejectDialog(false);
    setRejectComments('');
    setSelectedCase(null);
    toast.success('Case rejected and sent back to Coding Team');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 mb-2">Insurance Team Gate</h2>
        <p className="text-gray-600">Process medical reports and review coded procedures</p>
      </div>

      {/* New Reports Section */}
      <div className="space-y-4">
        <h3 className="text-gray-900">New Reports</h3>
        {newCases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No new reports</p>
            </CardContent>
          </Card>
        ) : (
          newCases.map((caseItem) => (
            <Card key={caseItem.id} className="border-blue-200 bg-blue-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  <Badge className="bg-blue-100 text-blue-800">New</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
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

                <Button 
                  onClick={() => handleReceiveCase(caseItem)}
                  className="w-full"
                >
                  <FileCheck className="h-4 w-4 mr-2" />
                  Mark as Received & Convert to Codes
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Review Cases Section */}
      <div className="space-y-4">
        <h3 className="text-gray-900">Cases for Review</h3>
        {reviewCases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No cases pending review</p>
            </CardContent>
          </Card>
        ) : (
          reviewCases.map((caseItem) => (
            <Card key={caseItem.id} className="border-orange-200 bg-orange-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  <Badge className="bg-orange-100 text-orange-800">Review Required</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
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

                  <div className="flex items-start gap-2 col-span-2">
                    <Building className="h-4 w-4 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Business Unit</p>
                      <p className="text-gray-900">{caseItem.patient.businessUnit}</p>
                    </div>
                  </div>

                  <div className="col-span-2">
                    <p className="text-sm text-gray-600 mb-2">Optimized Medical Codes</p>
                    {caseItem.codes && caseItem.codes.map((code, idx) => (
                      <div key={idx} className="flex items-center gap-2 mb-1">
                        <Badge variant="outline">{code.code}</Badge>
                        <span className="text-sm text-gray-700">{code.description}</span>
                      </div>
                    ))}
                  </div>

                  {caseItem.codingNotes && (
                    <div className="col-span-2 p-3 bg-white rounded border">
                      <p className="text-sm text-gray-600 mb-1">Coding Team Notes</p>
                      <p className="text-sm text-gray-900">{caseItem.codingNotes}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleApprove(caseItem)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Approve & Forward to Audit
                  </Button>
                  <Button 
                    onClick={() => {
                      setSelectedCase(caseItem);
                      setShowRejectDialog(true);
                    }}
                    variant="outline"
                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Reject & Send Back
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Case</DialogTitle>
            <DialogDescription>
              Provide comments explaining why this case is being rejected
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comments">Rejection Comments</Label>
              <Textarea
                id="comments"
                value={rejectComments}
                onChange={(e) => setRejectComments(e.target.value)}
                placeholder="Enter your comments..."
                rows={4}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleReject} className="bg-red-600 hover:bg-red-700">
                Submit Rejection
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}