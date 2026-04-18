import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Student } from './models/Student';
import { Course, Assignment } from './models/Course';
import Dashboard from './components/Dashboard';
import UMLBoard from './components/UMLBoard';
import { GraduationCap, User } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'uml'>('dashboard');

  // Instantiate OOP Models
  const student = useMemo(() => {
    const s = new Student('Alex Rivers', 'alex.rivers@university.edu');
    
    // Create Courses (Inheritance)
    const cs101 = new Course('Intro to Software Engineering', 'CS-101', 4);
    const math201 = new Course('Advanced Calculus', 'MATH-201', 3);
    const design301 = new Course('User Interface Design', 'DES-301', 3);

    // Create Assignments (Encapsulation / Polymorphism)
    const a1 = new Assignment('OOP Project Proposal', new Date(Date.now() + 1000 * 60 * 60 * 24 * 2)); // 2 days
    const a2 = new Assignment('Design System Phase 1', new Date(Date.now() + 1000 * 60 * 60 * 24 * 5)); // 5 days
    const a3 = new Assignment('Calculus Problem Set 4', new Date(Date.now() - 1000 * 60 * 60 * 24 * 1)); // 1 day overdue (manual)
    
    a1.status = 'in-progress';
    a2.status = 'pending';
    a3.status = 'completed'; // Just to show progress

    const a4 = new Assignment('Architectural Review', new Date(Date.now() + 1000 * 60 * 60 * 24 * 10));
    
    // Aggregation
    cs101.addAssignment(a1);
    cs101.addAssignment(a4);
    design301.addAssignment(a2);
    math201.addAssignment(a3);

    s.enroll(cs101);
    s.enroll(math201);
    s.enroll(design301);

    return s;
  }, []);

  return (
    <div className="min-h-screen bg-[#F0F4F8] flex flex-col p-6 animate-in fade-in duration-700">
      {/* Header logic from Bento Design */}
      <header className="flex justify-between items-center mb-8 px-2 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#3B82F6] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-2xl font-extrabold text-[#3B82F6] tracking-tight">CampusCore.edu</h1>
        </div>

        <nav className="hidden md:flex bg-white border-2 border-[#E5E7EB] rounded-2xl p-1 gap-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'dashboard' ? 'bg-[#1F2937] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('uml')}
            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'uml' ? 'bg-[#1F2937] text-white shadow-md' : 'text-[#6B7280] hover:bg-slate-50'}`}
          >
            Blueprint
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <div className="progress-pill hidden sm:flex">Lvl 12 Student: {student.name.split(' ')[0]}</div>
          <div className="w-10 h-10 bg-slate-200 border-2 border-white rounded-full overflow-hidden shadow-sm">
            <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500">
              <User size={20} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto w-full flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Dashboard student={student} />
            </motion.div>
          ) : (
            <motion.div
              key="uml"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <UMLBoard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
