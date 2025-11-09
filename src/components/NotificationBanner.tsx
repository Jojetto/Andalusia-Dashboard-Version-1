import { motion, AnimatePresence } from 'motion/react';
import { X, Bell } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface NotificationBannerProps {
  show: boolean;
  onClose: () => void;
  patientName: string;
  age: number;
  businessUnit: string;
  procedure: string;
  role: string;
}

export function NotificationBanner({ 
  show, 
  onClose, 
  patientName, 
  age, 
  businessUnit, 
  procedure,
  role 
}: NotificationBannerProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-4 right-4 z-50 w-96"
        >
          <Card className="bg-blue-50 border-blue-200 shadow-lg">
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 0.5, 
                      repeat: 3,
                      repeatDelay: 0.3 
                    }}
                  >
                    <Bell className="h-5 w-5 text-blue-600" />
                  </motion.div>
                  <h3 className="text-blue-900">New Medical Report</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white">
                    {role}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-600">Patient:</p>
                    <p className="text-gray-900">{patientName}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Age:</p>
                    <p className="text-gray-900">{age} years</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Business Unit:</p>
                    <p className="text-gray-900">{businessUnit}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-gray-600">Procedure:</p>
                    <p className="text-gray-900">{procedure}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
