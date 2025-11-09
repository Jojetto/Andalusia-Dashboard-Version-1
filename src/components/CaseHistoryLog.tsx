import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Clock, User, FileText, CheckCircle } from 'lucide-react';
import type { Case } from '../types/case';

interface CaseHistoryLogProps {
  selectedCase: Case | null;
}

export function CaseHistoryLog({ selectedCase }: CaseHistoryLogProps) {
  if (!selectedCase) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Case History</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-gray-500">Select a case to view history</p>
        </CardContent>
      </Card>
    );
  }

  const getStatusColor = (status: Case['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'audit_review':
        return 'bg-indigo-100 text-indigo-800';
      case 'insurance_review':
        return 'bg-orange-100 text-orange-800';
      case 'coding':
        return 'bg-purple-100 text-purple-800';
      case 'received_insurance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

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
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Case History</CardTitle>
          <Badge className={getStatusColor(selectedCase.status)}>
            {selectedCase.status.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>
        <div className="space-y-1 pt-2">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">{selectedCase.patient.name}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <FileText className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">{selectedCase.id}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-4">
            {selectedCase.history.map((entry, idx) => (
              <div key={idx} className="relative pl-6 pb-4 border-l-2 border-gray-200 last:border-l-0">
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-900">{entry.actor}</span>
                    <Badge variant="outline" className="text-xs">
                      {entry.action}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    {formatDate(entry.timestamp)}
                  </div>
                  {entry.notes && (
                    <p className="text-sm text-gray-700 mt-2 p-2 bg-gray-50 rounded">
                      {entry.notes}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {selectedCase.completedAt && (
              <div className="relative pl-6 pb-4">
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-green-500 border-2 border-white flex items-center justify-center">
                  <CheckCircle className="h-3 w-3 text-white" />
                </div>
                <div className="space-y-1">
                  <span className="text-sm text-green-700">Case Completed</span>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    {formatDate(selectedCase.completedAt)}
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
