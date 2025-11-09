import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { FileText, Calendar, User, Building, Activity } from 'lucide-react';
import type { Case } from '../types/case';

interface SharedReportPanelProps {
  cases: Case[];
}

export function SharedReportPanel({ cases }: SharedReportPanelProps) {
  const getStatusColor = (status: Case['status']) => {
    switch (status) {
      case 'uploaded':
        return 'bg-blue-100 text-blue-800';
      case 'received_insurance':
        return 'bg-yellow-100 text-yellow-800';
      case 'coding':
        return 'bg-purple-100 text-purple-800';
      case 'insurance_review':
        return 'bg-orange-100 text-orange-800';
      case 'audit_review':
        return 'bg-indigo-100 text-indigo-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: Case['status']) => {
    switch (status) {
      case 'uploaded':
        return 'New Upload';
      case 'received_insurance':
        return 'Insurance Processing';
      case 'coding':
        return 'Medical Coding';
      case 'insurance_review':
        return 'Insurance Review';
      case 'audit_review':
        return 'Audit Review';
      case 'completed':
        return 'Completed';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-gray-900 mb-2">Shared Report Panel</h3>
        <p className="text-gray-600 text-sm">All uploaded medical reports accessible to team members</p>
      </div>

      <div className="grid gap-4">
        {cases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No reports uploaded yet</p>
            </CardContent>
          </Card>
        ) : (
          cases.map((caseItem) => (
            <Card key={caseItem.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  </div>
                  <Badge className={getStatusColor(caseItem.status)}>
                    {getStatusLabel(caseItem.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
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

                  {caseItem.reportFileName && (
                    <div className="col-span-2 flex items-center gap-2 mt-2 p-2 bg-gray-50 rounded">
                      <FileText className="h-4 w-4 text-gray-600" />
                      <span className="text-sm text-gray-700">{caseItem.reportFileName}</span>
                    </div>
                  )}

                  {caseItem.procedure.description && (
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600">Description</p>
                      <p className="text-sm text-gray-900">{caseItem.procedure.description}</p>
                    </div>
                  )}

                  {caseItem.codes && caseItem.codes.length > 0 && (
                    <div className="col-span-2">
                      <p className="text-sm text-gray-600 mb-2">Medical Codes</p>
                      <div className="space-y-1">
                        {caseItem.codes.map((code, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <Badge variant="outline">{code.code}</Badge>
                            <span className="text-gray-700">{code.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
