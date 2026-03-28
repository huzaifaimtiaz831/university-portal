import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddStudent({ addStudent }) {
  const [formData, setFormData] = useState({ name: '', major: '', gpa: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.major || !formData.gpa) return;
    
    addStudent({
      id: Math.floor(1000 + Math.random() * 9000).toString(),
      name: formData.name,
      major: formData.major,
      gpa: parseFloat(formData.gpa).toFixed(2)
    });
    
    navigate('/'); // Redirect to directory after adding
  };

  const inputClasses = "w-full bg-black border border-darkblue-800 rounded-lg p-3 text-white focus:outline-none focus:border-darkblue-400 focus:ring-1 focus:ring-darkblue-400 transition-all";

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center text-white">Enroll Student</h2>
      <form onSubmit={handleSubmit} className="bg-darkblue-900/40 p-8 rounded-2xl border border-darkblue-800 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
          <input 
            type="text" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className={inputClasses}
            placeholder="Jane Doe"
          />
        </div>
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-400 mb-2">Major</label>
          <input 
            type="text" 
            value={formData.major} 
            onChange={(e) => setFormData({...formData, major: e.target.value})}
            className={inputClasses}
            placeholder="Computer Science"
          />
        </div>
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-400 mb-2">GPA</label>
          <input 
            type="number" 
            step="0.01" 
            min="0" max="4.0"
            value={formData.gpa} 
            onChange={(e) => setFormData({...formData, gpa: e.target.value})}
            className={inputClasses}
            placeholder="3.8"
          />
        </div>
        <button 
          type="submit" 
          className="w-full bg-darkblue-400 text-black font-bold py-3 px-4 rounded-lg hover:bg-blue-400 hover:shadow-[0_0_20px_rgba(58,134,255,0.4)] transition-all duration-300"
        >
          Add to Registry
        </button>
      </form>
    </div>
  );
}