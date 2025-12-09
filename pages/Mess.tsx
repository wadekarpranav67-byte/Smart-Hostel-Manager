import React, { useState } from 'react';
import { Card, Button, TextArea } from '../components/UI';
import { MOCK_MENU } from '../constants';
import { Star, MessageSquare } from 'lucide-react';
import { generateMessFeedbackAnalysis } from '../services/geminiService';

const Mess: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  
  // AI Chef State
  const [chefResponse, setChefResponse] = useState<{ summary: string; suggestion: string } | null>(null);

  const handleSubmitFeedback = async () => {
    if (rating === 0) return;
    setIsSubmitting(true);
    
    // Simulate aggregation of feedback for the AI
    // In a real app, this would come from the backend database of all feedbacks today
    const mockRatings = [4, 5, 3, 2, rating]; 
    const mockComments = [
        "Food was okay but cold.", 
        "Loved the Paneer!", 
        "Rice was a bit undercooked.", 
        comment
    ];

    const analysis = await generateMessFeedbackAnalysis(mockRatings, mockComments);
    
    setChefResponse(analysis);
    setIsSubmitting(false);
    setFeedbackSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Mess Hall & Menu</h2>
        <p className="text-slate-500">Check today's menu and share your feedback.</p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Menu Section */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-slate-800">Today's Menu</h3>
          {MOCK_MENU.map((item) => (
             <div key={item.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-start gap-4">
                <div className={`p-3 rounded-lg text-white font-bold text-xs uppercase tracking-wider w-24 text-center shrink-0
                  ${item.type === 'Breakfast' ? 'bg-orange-400' : 
                    item.type === 'Lunch' ? 'bg-emerald-500' : 
                    item.type === 'Snacks' ? 'bg-yellow-400' : 'bg-indigo-500'}`}
                >
                  {item.type}
                </div>
                <div>
                   <h4 className="font-bold text-slate-800">{item.name}</h4>
                   <p className="text-sm text-slate-500 mt-1">{item.description}</p>
                </div>
             </div>
          ))}
        </div>

        {/* Feedback Section */}
        <div className="space-y-6">
           <Card title="Rate Today's Food">
              {!feedbackSubmitted ? (
                <div className="space-y-4">
                  <div className="flex justify-center gap-2 py-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        onClick={() => setRating(star)}
                        className={`transition-all hover:scale-110 ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`}
                      >
                        <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                  <TextArea 
                    placeholder="Any suggestions for the chef? (e.g., Less oil in dal, spicy samosa)" 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                  <Button 
                    className="w-full" 
                    onClick={handleSubmitFeedback} 
                    disabled={rating === 0}
                    isLoading={isSubmitting}
                  >
                    Submit Feedback
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <MessageSquare size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Feedback Received!</h3>
                    <p className="text-slate-500">Thank you for helping us improve.</p>
                  </div>
                  
                  {chefResponse && (
                     <div className="mt-6 bg-slate-50 rounded-xl p-4 text-left border border-slate-100">
                        <div className="flex items-center gap-2 mb-2">
                           <span className="text-xs font-bold bg-indigo-100 text-indigo-700 px-2 py-1 rounded">AI Chef Analysis</span>
                        </div>
                        <p className="text-sm text-slate-700 mb-3"><span className="font-semibold">Summary:</span> {chefResponse.summary}</p>
                        <div className="bg-white p-3 rounded border border-slate-200">
                           <p className="text-xs text-slate-500 uppercase font-bold mb-1">Chef's Improvement Plan</p>
                           <p className="text-sm text-slate-800 italic">"{chefResponse.suggestion}"</p>
                        </div>
                     </div>
                  )}

                  <Button variant="ghost" onClick={() => { setFeedbackSubmitted(false); setRating(0); setComment(''); setChefResponse(null); }}>
                    Submit Another
                  </Button>
                </div>
              )}
           </Card>

           <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Weekly Special Vote</h3>
              <p className="text-indigo-100 text-sm mb-4">Vote for Sunday's special lunch item.</p>
              
              <div className="space-y-3">
                 <div className="flex items-center justify-between bg-white/10 p-2 rounded cursor-pointer hover:bg-white/20 transition">
                    <span>Hyderabadi Biryani</span>
                    <span className="font-bold">45%</span>
                 </div>
                 <div className="flex items-center justify-between bg-white/10 p-2 rounded cursor-pointer hover:bg-white/20 transition">
                    <span>Chole Bhature</span>
                    <span className="font-bold">30%</span>
                 </div>
                 <div className="flex items-center justify-between bg-white/10 p-2 rounded cursor-pointer hover:bg-white/20 transition">
                    <span>Masala Dosa</span>
                    <span className="font-bold">25%</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Mess;