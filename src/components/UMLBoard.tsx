import { motion } from 'motion/react';
import { Layers, Cpu, Box, Share2 } from 'lucide-react';

export default function UMLBoard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 pb-20">
      <div className="lg:col-span-4 mb-4">
        <header className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1F2937]">Architectural Blueprint</h2>
          <p className="text-[#6B7280] max-w-2xl text-sm font-medium">
            Strict OOP modeling for deterministic student lifecycle management.
          </p>
        </header>
      </div>

      {/* UML Class Diagram Section - span-3-2 in spirit */}
      <div className="bento-card lg:col-span-3 lg:row-span-2 overflow-hidden bg-[#FAFAFA] min-h-[500px]">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-blue-100 rounded-lg text-[#3B82F6]">
                <Share2 size={20} />
             </div>
             <span className="card-title mb-0">Class Composition Diagram</span>
          </div>
          <div className="flex gap-2">
             <div className="w-2 h-2 rounded-full bg-slate-200" />
             <div className="w-2 h-2 rounded-full bg-slate-200" />
             <div className="w-2 h-2 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="relative h-[400px] font-mono text-xs overflow-x-auto">
          {/* Grid Lines */}
          <div className="absolute inset-0 opacity-5" 
               style={{ backgroundImage: 'linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

          {/* Abstract Class: AcademicEntity */}
          <UMLClass 
            title="AcademicEntity (Abstract)"
            fields={['_id: string', '_title: string', '_description: string']}
            methods={['+ getProgress(): number']}
            x="200px" y="0px"
            color="border-[#8B5CF6]"
          />

          {/* Inheritance Arrows */}
          <UMLArrow from={{x: '300px', y: '120px'}} to={{x: '100px', y: '180px'}} label="Extends" />
          <UMLArrow from={{x: '300px', y: '120px'}} to={{x: '500px', y: '180px'}} label="Extends" />

          {/* Subclass: Course */}
          <UMLClass 
            title="Course"
            fields={['_code: string']}
            methods={['+ addAssignment()']}
            x="00px" y="180px"
            color="border-[#3B82F6]"
          />

          {/* Subclass: Assignment */}
          <UMLClass 
            title="Assignment"
            fields={['_dueDate: Date']}
            x="400px" y="180px"
            color="border-[#3B82F6]"
          />
          
          <UMLClass 
            title="Student"
            fields={['_name: string', '_courses: Course[]']}
            methods={['+ enroll()', '+ getOverallProgress()']}
            x="50px" y="320px"
            color="border-[#10B981]"
          />
        </div>
      </div>

      {/* Side Details / Principles */}
      <div className="space-y-4 lg:col-span-1 lg:row-span-2">
        <PrincipleTile 
          icon={<Layers size={18} />} 
          title="Inheritance" 
          desc="Shared state in base class."
          color="text-[#3B82F6]"
        />
        <PrincipleTile 
          icon={<Cpu size={18} />} 
          title="Abstraction" 
          desc="Interface blueprints."
          color="text-[#8B5CF6]"
        />
        <PrincipleTile 
          icon={<Box size={18} />} 
          title="Encapsulation" 
          desc="Controlled data access."
          color="text-[#10B981]"
        />
        <div className="bento-card bg-[#1F2937] text-white">
          <span className="card-title text-slate-400">Implementation</span>
          <code className="text-[10px] text-slate-300 block mt-2">
            public abstract class Entity {'{'} ... {'}'}
          </code>
        </div>
      </div>
    </div>
  );
}

function PrincipleTile({ icon, title, desc, color }: any) {
  return (
    <div className="bento-card">
      <div className="flex items-center gap-3">
        <div className={`${color} opacity-70`}>{icon}</div>
        <div className="font-bold text-xs">{title}</div>
      </div>
      <p className="text-[10px] text-[#6B7280] mt-1">{desc}</p>
    </div>
  );
}

function UMLClass({ title, fields = [], methods = [], x, y, color }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`absolute z-20 w-48 bg-white border-2 ${color} rounded-lg shadow-sm flex flex-col text-[#1F2937] select-none`}
      style={{ top: y, left: x }}
    >
      <div className="p-2 font-bold border-b border-slate-100 text-[10px] text-center bg-slate-50">{title}</div>
      <div className="p-2 border-b border-slate-100 font-mono text-[9px] space-y-0.5">
        {fields.map((f: string) => <div key={f}>{f}</div>)}
      </div>
      {methods.length > 0 && (
        <div className="p-2 font-mono text-[9px] space-y-0.5">
          {methods.map((m: string) => <div key={m}>{m}</div>)}
        </div>
      )}
    </motion.div>
  );
}

function UMLArrow({ from, to, label, vertical = false }: any) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#4f46e5" />
        </marker>
      </defs>
      <line 
        x1={from.x} y1={from.y} 
        x2={to.x} y2={to.y} 
        stroke="#4f46e5" 
        strokeWidth="2" 
        strokeDasharray="5,5"
        markerEnd="url(#arrowhead)"
      />
      <text 
        x={(parseFloat(from.x) + parseFloat(to.x)) / 2} 
        y={(parseFloat(from.y) + parseFloat(to.y)) / 2 - 10} 
        fill="#94a3b8" 
        className="font-mono text-[10px]"
      >
        {label}
      </text>
    </svg>
  );
}
