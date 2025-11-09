import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, User, Calendar, Building, Activity, FileText } from 'lucide-react';
import type { Case } from '../types/case';

interface CompletedCasesPanelProps {
  cases: Case[];
}

export function CompletedCasesPanel({ cases }: CompletedCasesPanelProps) {
  const completedCases = cases.filter(c => c.status === 'completed');

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-gray-900 mb-2">Completed Cases</h3>
        <p className="text-gray-600 text-sm">Cases approved and sent to Insurance Company</p>
      </div>

      <div className="grid gap-4">
        {completedCases.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-gray-500">No completed cases yet</p>
            </CardContent>
          </Card>
        ) : (
          completedCases.map((caseItem) => (
            <Card key={caseItem.id} className="border-green-200 bg-green-50">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <CardTitle className="text-lg">{caseItem.id}</CardTitle>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    Completed
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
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

                  {caseItem.codes && caseItem.codes.length > 0 && (
                    <div className="p-3 bg-white rounded border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-4 w-4 text-green-600" />
                        <p className="text-sm text-green-700">Final Approved Codes</p>
                      </div>
                      <div className="space-y-1">
                        {caseItem.codes.map((code, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-green-50 border-green-300">
                              {code.code}
                            </Badge>
                            <span className="text-sm text-gray-700">{code.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {caseItem.completedAt && (
                    <div className="p-2 bg-white rounded border text-sm">
                      <p className="text-gray-600">
                        Completed on: <span className="text-gray-900">{formatDate(caseItem.completedAt)}</span>
                      </p>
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
