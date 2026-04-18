import { Student } from '../models/Student';
import { Course, Assignment } from '../models/Course';
import { motion } from 'motion/react';
import { BookOpen, Calendar, CheckCircle2, Clock, MoreHorizontal, Plus } from 'lucide-react';

export default function Dashboard({ student }: { student: Student }) {
  const allAssignments = student.getAllAssignments();
  const upcoming = allAssignments
    .filter(a => a.status !== 'completed')
    .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
    .slice(0, 4);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-none md:grid-rows-3 gap-4 min-h-[700px]">
      {/* Active Learning Hero - span-2-2 */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bento-card span-2-2 md:col-span-2 md:row-span-2 hero-gradient"
      >
        <div>
          <span className="card-title">Active Class</span>
          <h2 className="text-[32px] font-extrabold leading-tight text-[#1F2937] mb-2">{student.courses[0]?.title || 'Enrolling...'}</h2>
          <p className="text-[#4B5563] text-sm mt-3 opacity-80 leading-relaxed">
            Manage your academic lifecycle with strictly implemented OOP principles. 
            View blueprints, track dependencies, and maintain data integrity.
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-white/50 p-4 rounded-xl border border-white/30 backdrop-blur-sm">
             <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-500">Course Progress</span>
                <span className="text-[#3B82F6]">{student.courses[0]?.getProgress()}%</span>
             </div>
             <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                <div className="h-full bg-[#3B82F6] rounded-full" style={{ width: `${student.courses[0]?.getProgress()}%` }} />
             </div>
          </div>
          <button className="btn-action w-full">Continue Learning</button>
        </div>
      </motion.div>

      {/* Stats - Dashboard style */}
      <div className="bento-card flex flex-col justify-center">
        <span className="card-title">Overall Score</span>
        <div className="text-[48px] font-extralight text-[#8B5CF6] leading-none mb-1">{student.getOverallProgress()}%</div>
        <p className="text-[12px] text-[#6B7280]">Aggregate academic health</p>
      </div>

      <div className="bento-card">
        <span className="card-title">Daily Concept</span>
        <h3 className="font-bold text-lg mb-1">Polymorphism</h3>
        <p className="text-[12px] text-[#6B7280]">Objects of different classes can be treated as objects of a common base class.</p>
      </div>

      {/* Courses Loop as smaller cards or info blocks */}
      <div className="bento-card md:col-span-2 space-y-4">
        <span className="card-title">Current Semester Load</span>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {student.courses.map(course => (
            <div key={course.id} className="min-w-[150px] bg-slate-50 p-4 rounded-xl border border-slate-100 shrink-0">
               <p className="text-[10px] font-bold text-[#3B82F6] mb-1">{course.code}</p>
               <h4 className="font-bold text-sm truncate">{course.title}</h4>
            </div>
          ))}
          <div className="min-w-[150px] border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center p-4 text-slate-400">
             <Plus size={16} />
          </div>
        </div>
      </div>

      {/* Deadlines - span-2-1 */}
      <div className="bento-card md:col-span-2 md:row-span-1">
        <div className="flex justify-between items-center mb-4">
          <span className="card-title">Academic Milestones</span>
          <span className="text-[10px] font-bold text-[#6B7280]">{student.getPendingAssignmentsCount()} pending</span>
        </div>
        <div className="flex gap-3 overflow-x-auto scrollbar-none">
          {upcoming.map(task => (
             <div key={task.id} className="flex-1 min-w-[180px] bg-[#F9FAFB] p-3 rounded-xl border-2 border-white shadow-sm">
                <h4 className="font-bold text-xs truncate mb-1">{task.title}</h4>
                <div className="flex items-center gap-2 text-[10px] text-slate-400">
                   <Calendar size={10} />
                   <span>{task.dueDate.toLocaleDateString()}</span>
                </div>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
