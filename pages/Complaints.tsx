import React, { useState } from 'react';
import { Card, Button, Input, TextArea, Badge } from '../components/UI';
import { Complaint, ComplaintStatus, Priority } from '../types';
import { MOCK_COMPLAINTS } from '../constants';
import { Sparkles, Plus, AlertCircle, CheckCircle } from 'lucide-react';
import { analyzeComplaint } from '../services/geminiService';

const Complaints: React.FC = () => {
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // AI Form State
  const [aiResult, setAiResult] = useState<{
    category: string;
    priority: Priority;
    title: string;
    aiSummary?: string;
  } | null>(null);

  const handleAnalyze = async () => {
    if (!description.trim()) return;
    setIsAnalyzing(true);
    const result = await analyzeComplaint(description);
    setAiResult({
      category: result.category,
      priority: result.priority as Priority,
      title: result.title,
      aiSummary: result.aiSummary
    });
    setIsAnalyzing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiResult) return;

    const newComplaint: Complaint = {
      id: Date.now().toString(),
      title: aiResult.title,
      description: description,
      category: aiResult.category,
      priority: aiResult.priority,
      status: ComplaintStatus.Pending,
      createdAt: new Date(),
      aiAnalysis: aiResult.aiSummary,
    };

    setComplaints([newComplaint, ...complaints]);
    setIsFormOpen(false);
    setDescription('');
    setAiResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Complaints & Requests</h2>
          <p className="text-slate-500">Report issues and track resolution status.</p>
        </div>
        <Button onClick={() => setIsFormOpen(!isFormOpen)}>
          {isFormOpen ? 'Cancel' : <><Plus size={18} /> New Complaint</>}
        </Button>
      </div>

      {isFormOpen && (
        <Card className="border-indigo-100 shadow-md ring-4 ring-indigo-50/50">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Sparkles className="text-indigo-500" size={20} />
              AI-Assisted Complaint Register
            </h3>
            
            <div className="bg-indigo-50 p-4 rounded-lg text-sm text-indigo-800">
              Describe your issue in detail. Our AI will automatically categorize it and assign a priority level to ensure it reaches the right maintenance team quickly.
            </div>

            <TextArea 
              label="Describe the issue" 
              placeholder="e.g., The tube light in room 304 keeps flickering and there is a burning smell..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />

            {!aiResult ? (
              <div className="flex justify-end">
                 <Button 
                   type="button" 
                   onClick={handleAnalyze} 
                   disabled={!description.trim()} 
                   isLoading={isAnalyzing}
                 >
                   Analyze Issue <Sparkles size={16} />
                 </Button>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in">
                 <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start">
                       <div>
                          <p className="text-xs text-slate-500 uppercase font-bold">Detected Category</p>
                          <p className="font-medium text-slate-800">{aiResult.category}</p>
                       </div>
                       <div className="text-right">
                          <p className="text-xs text-slate-500 uppercase font-bold">Priority</p>
                          <Badge color={aiResult.priority === Priority.High || aiResult.priority === Priority.Critical ? 'red' : 'blue'}>
                            {aiResult.priority}
                          </Badge>
                       </div>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 uppercase font-bold">Auto-Generated Title</p>
                        <p className="font-medium text-slate-800">{aiResult.title}</p>
                    </div>
                    {aiResult.aiSummary && (
                      <div className="bg-indigo-50/50 p-3 rounded text-sm text-indigo-700 flex gap-2">
                         <Sparkles size={16} className="mt-0.5 shrink-0" />
                         <span>{aiResult.aiSummary}</span>
                      </div>
                    )}
                 </div>
                 <div className="flex justify-end gap-3">
                    <Button type="button" variant="ghost" onClick={() => setAiResult(null)}>Edit</Button>
                    <Button type="submit">Confirm & Submit</Button>
                 </div>
              </div>
            )}
          </form>
        </Card>
      )}

      <div className="space-y-4">
        {complaints.map(complaint => (
          <Card key={complaint.id} className="hover:shadow-md transition-shadow">
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                   <h3 className="font-bold text-slate-800">{complaint.title}</h3>
                   <Badge color="gray">{complaint.category}</Badge>
                   {complaint.priority === Priority.Critical && <Badge color="red">Critical</Badge>}
                </div>
                <p className="text-slate-600 text-sm">{complaint.description}</p>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
                  <span>ID: #{complaint.id}</span>
                  <span>•</span>
                  <span>{complaint.createdAt.toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between min-w-[120px]">
                <Badge 
                  color={
                    complaint.status === ComplaintStatus.Resolved ? 'green' : 
                    complaint.status === ComplaintStatus.In_Progress ? 'blue' : 'yellow'
                  }
                >
                  {complaint.status}
                </Badge>
                {complaint.status === ComplaintStatus.Pending && (
                   <span className="text-xs text-slate-400 flex items-center gap-1 mt-2">
                     <AlertCircle size={12} /> Awaiting Review
                   </span>
                )}
                {complaint.status === ComplaintStatus.Resolved && (
                   <span className="text-xs text-green-600 flex items-center gap-1 mt-2">
                     <CheckCircle size={12} /> Closed
                   </span>
                )}
              </div>
            </div>
            {complaint.aiAnalysis && (
              <div className="mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-500 italic flex items-center gap-1">
                   <Sparkles size={12} /> {complaint.aiAnalysis}
                </p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Complaints;