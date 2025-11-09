import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Check, Edit, Plus, Trash2, User, Calendar, Building, Activity } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { Case, MedicalCode } from '../types/case';

interface CodingDashboardProps {
  cases: Case[];
  onOptimizeCodes: (caseId: string, codes: MedicalCode[], notes: string) => void;
}

export function CodingDashboard({ cases, onOptimizeCodes }: CodingDashboardProps) {
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [showChangeDialog, setShowChangeDialog] = useState(false);
  const [showOptimizeDialog, setShowOptimizeDialog] = useState(false);
  const [modificationNotes, setModificationNotes] = useState('');
  const [editedCodes, setEditedCodes] = useState<MedicalCode[]>([]);
  const [needsChanges, setNeedsChanges] = useState(false);

  const codingCases = cases.filter(c => c.status === 'coding');

  const handleOptimizeClick = (caseItem: Case) => {
    setSelectedCase(caseItem);
    setEditedCodes(caseItem.codes || []);
    setShowOptimizeDialog(true);
    setNeedsChanges(false);
    setModificationNotes('');
  };

  const handleOptimizeCheck = () => {
    // Simulate optimization check
    const random = Math.random();
    if (random > 0.5) {
      setNeedsChanges(true);
      toast.info('Optimization found potential improvements');
    } else {
      setNeedsChanges(false);
      toast.success('No changes needed - codes are optimal');
    }
  };

  const handleForwardUnchanged = () => {
    if (!selectedCase) return;
    
    onOptimizeCodes(selectedCase.id, selectedCase.codes || [], 'No changes required - codes are optimal');
    setShowOptimizeDialog(false);
    setSelectedCase(null);
    toast.success('Case forwarded back to Insurance Team');
  };

  const handleOpenChangeForm = () => {
    setShowOptimizeDialog(false);
    setShowChangeDialog(true);
  };

  const handleAddCode = () => {
    setEditedCodes([...editedCodes, { code: '', description: '' }]);
  };

  const handleRemoveCode = (index: number) => {
    setEditedCodes(editedCodes.filter((_, i) => i !== index));
  };

  const handleCodeChange = (index: number, field: 'code' | 'description', value: string) => {
    const updated = [...editedCodes];
    updated[index][field] = value;
    setEditedCodes(updated);
  };

  const handleSubmitChanges = () => {
    if (!selectedCase || !modificationNotes.trim()) {
      toast.error('Please provide modification notes');
      return;
    }

    const validCodes = editedCodes.filter(c => c.code && c.description);
    if (validCodes.length === 0) {
      toast.error('Please add at least one valid code');
      return;
    }

    onOptimizeCodes(selectedCase.id, validCodes, modificationNotes);
    setShowChangeDialog(false);
    setSelectedCase(null);
    setModificationNotes('');
    setEditedCodes([]);
    toast.success('Changes submitted and sent to Insurance Team');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 mb-2">Medical Coding Team Gate</h2>
        <p className="text-gray-600">Optimize and validate medical codes</p>
      </div>

      <div className="space-y-4">
        {codingCases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No cases assigned for coding</p>
            </CardContent>
          </Card>
        ) : (
          codingCases.map((caseItem) => (
            <Card key={caseItem.id} className="border-purple-200 bg-purple-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  <Badge className="bg-purple-100 text-purple-800">Coding Required</Badge>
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

                  <div className="col-span-2">
                    <p className="text-sm text-gray-600 mb-2">Current Medical Codes</p>
                    {caseItem.codes && caseItem.codes.map((code, idx) => (
                      <div key={idx} className="flex items-center gap-2 mb-1">
                        <Badge variant="outline">{code.code}</Badge>
                        <span className="text-sm text-gray-700">{code.description}</span>
                      </div>
                    ))}
                  </div>

                  {caseItem.insuranceNotes && (
                    <div className="col-span-2 p-3 bg-white rounded border border-red-200">
                      <p className="text-sm text-red-600 mb-1">Insurance Team Rejection Notes</p>
                      <p className="text-sm text-gray-900">{caseItem.insuranceNotes}</p>
                    </div>
                  )}
                </div>

                <Button 
                  onClick={() => handleOptimizeClick(caseItem)}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  <Check className="h-4 w-4 mr-2" />
                  Optimize Codes
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Optimize Dialog */}
      <Dialog open={showOptimizeDialog} onOpenChange={setShowOptimizeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Optimize Medical Codes</DialogTitle>
            <DialogDescription>
              Check if the current codes can be improved
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedCase && (
              <div className="p-3 bg-gray-50 rounded">
                <p className="text-sm text-gray-600 mb-2">Current Codes:</p>
                {selectedCase.codes?.map((code, idx) => (
                  <div key={idx} className="flex items-center gap-2 mb-1">
                    <Badge variant="outline">{code.code}</Badge>
                    <span className="text-sm">{code.description}</span>
                  </div>
                ))}
              </div>
            )}

            {needsChanges === false && (
              <Button onClick={handleOptimizeCheck} className="w-full">
                Run Optimization Check
              </Button>
            )}

            {needsChanges === true && (
              <div className="space-y-4">
                <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                  <p className="text-sm text-yellow-800">
                    Potential improvements detected. Please review and modify codes.
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleOpenChangeForm} className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Make Changes
                  </Button>
                  <Button onClick={handleForwardUnchanged} variant="outline" className="flex-1">
                    Forward Unchanged
                  </Button>
                </div>
              </div>
            )}

            {needsChanges === false && selectedCase && (
              <div className="space-y-4">
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <p className="text-sm text-green-800">
                    No optimization needed. Codes are already optimal.
                  </p>
                </div>
                <Button onClick={handleForwardUnchanged} className="w-full">
                  Forward to Insurance Team
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Change Dialog */}
      <Dialog open={showChangeDialog} onOpenChange={setShowChangeDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modify Medical Codes</DialogTitle>
            <DialogDescription>
              Update the medical codes and provide notes about the changes
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Medical Codes</Label>
                <Button onClick={handleAddCode} size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Code
                </Button>
              </div>
              
              {editedCodes.map((code, idx) => (
                <div key={idx} className="flex gap-2 items-start p-3 bg-gray-50 rounded">
                  <div className="flex-1 space-y-2">
                    <Input
                      placeholder="Code (e.g., 99213)"
                      value={code.code}
                      onChange={(e) => handleCodeChange(idx, 'code', e.target.value)}
                    />
                    <Input
                      placeholder="Description"
                      value={code.description}
                      onChange={(e) => handleCodeChange(idx, 'description', e.target.value)}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveCode(idx)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Modification Notes</Label>
              <Textarea
                id="notes"
                value={modificationNotes}
                onChange={(e) => setModificationNotes(e.target.value)}
                placeholder="Explain the changes made to the codes..."
                rows={4}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowChangeDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmitChanges} className="bg-purple-600 hover:bg-purple-700">
                Submit Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}