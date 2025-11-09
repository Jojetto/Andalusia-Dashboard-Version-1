import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Upload, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { Case, Patient, Procedure } from '../types/case';

interface SurgeonDashboardProps {
  onUploadReport: (caseData: Case) => void;
}

export function SurgeonDashboard({ onUploadReport }: SurgeonDashboardProps) {
  const [patientName, setPatientName] = useState('');
  const [age, setAge] = useState('');
  const [businessUnit, setBusinessUnit] = useState('');
  const [procedureName, setProcedureName] = useState('');
  const [procedureDescription, setProcedureDescription] = useState('');
  const [reportFile, setReportFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setReportFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!patientName || !age || !businessUnit || !procedureName || !reportFile) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newCase: Case = {
      id: `CASE-${Date.now()}`,
      patient: {
        name: patientName,
        age: parseInt(age),
        businessUnit: businessUnit,
      },
      procedure: {
        name: procedureName,
        description: procedureDescription,
      },
      reportFile: reportFile,
      reportFileName: reportFile.name,
      status: 'uploaded',
      history: [
        {
          timestamp: new Date(),
          actor: 'Surgeon',
          action: 'Uploaded medical report',
        },
      ],
      createdAt: new Date(),
    };

    onUploadReport(newCase);
    
    // Reset form
    setPatientName('');
    setAge('');
    setBusinessUnit('');
    setProcedureName('');
    setProcedureDescription('');
    setReportFile(null);
    
    toast.success('Medical report uploaded successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-gray-900 mb-2">Surgeon Gate</h2>
        <p className="text-gray-600">Upload medical reports for procedures</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Medical Report</CardTitle>
          <CardDescription>
            Fill in patient and procedure details to submit a new case
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age *</Label>
                <Input
                  id="age"
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter age"
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="businessUnit">Business Unit *</Label>
                <Input
                  id="businessUnit"
                  value={businessUnit}
                  onChange={(e) => setBusinessUnit(e.target.value)}
                  placeholder="e.g., Cardiology, Orthopedics"
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="procedureName">Procedure Name *</Label>
                <Input
                  id="procedureName"
                  value={procedureName}
                  onChange={(e) => setProcedureName(e.target.value)}
                  placeholder="e.g., Knee Arthroscopy"
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="procedureDescription">Procedure Description</Label>
                <Textarea
                  id="procedureDescription"
                  value={procedureDescription}
                  onChange={(e) => setProcedureDescription(e.target.value)}
                  placeholder="Enter detailed procedure description"
                  rows={3}
                />
              </div>

              <div className="space-y-2 col-span-2">
                <Label htmlFor="reportFile">Medical Report File *</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="reportFile"
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                  />
                  {reportFile && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <FileText className="h-4 w-4" />
                      {reportFile.name}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full">
              <Upload className="h-4 w-4 mr-2" />
              Upload Report
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}