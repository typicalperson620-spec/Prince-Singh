import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Edit2, Save, GraduationCap, Plus, Trash2 } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useSettings } from '../contexts/SettingsContext';

const defaultRteStudentsData = [
  {
    session: "2026",
    students: [
      { name: "Aaisha Kumari", father: "Kundan Kumar" },
      { name: "Anish Kumar", father: "Deepak Ram" },
      { name: "Anurag Kumar", father: "Ravi Kumar" },
      { name: "Satish Kr", father: "Nitish Kr" },
      { name: "Sarswati Vandana", father: "Ranjeet Singh" },
      { name: "Vikash Kumar", father: "Raju Saw" },
      { name: "Somya Kri", father: "Mritunjay Kr" },
      { name: "Saurav Kr", father: "Manish Kr" },
      { name: "Adarsh Kr", father: "Chansi Kr" },
      { name: "Pammy Kri", father: "Bablu Kr" },
    ]
  },
  {
    session: "2025",
    students: [
      { name: "Piyush Kr", father: "Sonu Kr" },
      { name: "Siddhant Kr", father: "Rakesh Kr" },
      { name: "Palash Kr", father: "Shyambabu Ram" },
      { name: "Abhishek Kr", father: "Rakesh Kr" },
      { name: "Akhil Kr", father: "Om Prakash Kr" },
      { name: "Esika Kri", father: "Ranjan Kr" },
      { name: "Aryan Kr", father: "Ranjeet Kr" },
      { name: "Ashtooran Kri", father: "Suresh Pal" },
      { name: "Kartik Kr Yadav", father: "Sanjay Singh" },
      { name: "Anushka Kri", father: "Ajay Kr" },
    ]
  },
  {
    session: "2024",
    students: [
      { name: "Priya Kri", father: "Pramod Singh" },
      { name: "Manshi Kri", father: "Chandan Kr" },
      { name: "Ritika Kri", father: "Mritujay Kr" },
      { name: "Supriya Kri", father: "Chandan Kr" },
      { name: "Pratap Kr", father: "Pawan Kr" },
      { name: "Aisha Kri", father: "Chasee Kr" },
      { name: "Narayan Kr", father: "Dhiraj Kr" },
      { name: "Aryan Raj", father: "Diku Kr" },
      { name: "Vansh Kr", father: "Pankaj Kr" },
      { name: "Chandani Kri", father: "Late Jitendra Kr" },
    ]
  },
  {
    session: "2023",
    students: [
      { name: "Pihu Kumari", father: "Pawan Kumar" },
      { name: "Sakrita Kumari", father: "Ashok Ram" },
      { name: "Shail Kumari", father: "Jyoti Kumar" },
      { name: "Rohit Kumar", father: "Raja Ray" },
      { name: "Sahil Kumar", father: "Chandan Kumar" },
      { name: "Raushani Kumari", father: "Santosh Kumar" },
      { name: "Subham Kumar", father: "Dipak Kumar" },
      { name: "Kumari Ayushi", father: "Sujit Kumar" },
      { name: "Amita Kumari", father: "Rakesh Ray" },
      { name: "Anshuman", father: "Diku Kumar" },
    ]
  },
  {
    session: "2022",
    students: [
      { name: "Ansh Dev", father: "Deepak Ram" },
      { name: "Ananya Kumari", father: "Late Santosh Kumar" },
      { name: "Vaishnavi Bharti", father: "Vicky Kumar" },
      { name: "Rahish Kumar", father: "Shatrudhan Mistri" },
      { name: "Harsh Raj", father: "Manoj Kr Singh" },
      { name: "Ashish Kr", father: "Sanjay Kumar" },
      { name: "Balkrishan Savraj", father: "Manoj Kr Singh" },
      { name: "Sandhya", father: "Dhiraj Kumar" },
      { name: "Anjali Kumari", father: "Niraj Nishchhal" },
      { name: "Priyanka Kumari", father: "Rajesh Singh" },
    ]
  },
  {
    session: "2021",
    students: [
      { name: "Muskan Kumari", father: "Late Naresh Kumar" },
      { name: "Arti Kumari", father: "Late Naresh Kumar" },
      { name: "Ananya Patel", father: "Amrendra Kumar" },
      { name: "Prince Kumar", father: "Sanjay Kumar" },
      { name: "Raushan Kumar", father: "Mintu Rai" },
      { name: "Suhani Kumari", father: "Bipin Kumar" },
      { name: "Raj Kumar", father: "Manoj Kumar" },
      { name: "Anu Kumari", father: "Ritesh Kumar" },
    ]
  }
];

export function RTE() {
  const { isAdmin } = useAdmin();
  const { settings, updateSettings } = useSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [rteText, setRteText] = useState(settings.rteText);
  const [rteData, setRteData] = useState(defaultRteStudentsData);
  const [activeTab, setActiveTab] = useState(defaultRteStudentsData[0].session);
  const [isEditingList, setIsEditingList] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('rte_students_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setRteData(parsed);
        if (parsed.length > 0) {
          setActiveTab(parsed[0].session);
        }
      } catch (e) {
        console.error("Failed to parse RTE data");
      }
    }
  }, []);

  const saveRteData = (newData: typeof defaultRteStudentsData) => {
    setRteData(newData);
    localStorage.setItem('rte_students_data', JSON.stringify(newData));
  };

  const handleSave = () => {
    updateSettings({ rteText });
    setIsEditing(false);
  };

  const handleAddSession = () => {
    const newSession = prompt("Enter new session year (e.g., 2027):");
    if (newSession && !rteData.find(d => d.session === newSession)) {
      const newData = [{ session: newSession, students: [] }, ...rteData];
      saveRteData(newData);
      setActiveTab(newSession);
    }
  };

  const handleDeleteSession = (session: string) => {
    if (confirm(`Are you sure you want to delete session ${session} and all its students?`)) {
      const newData = rteData.filter(d => d.session !== session);
      saveRteData(newData);
      if (activeTab === session && newData.length > 0) {
        setActiveTab(newData[0].session);
      }
    }
  };

  const handleAddStudent = () => {
    const newData = [...rteData];
    const sessionIndex = newData.findIndex(d => d.session === activeTab);
    if (sessionIndex !== -1) {
      newData[sessionIndex].students.push({ name: "New Student", father: "Father Name" });
      saveRteData(newData);
    }
  };

  const handleDeleteStudent = (idx: number) => {
    const newData = [...rteData];
    const sessionIndex = newData.findIndex(d => d.session === activeTab);
    if (sessionIndex !== -1) {
      newData[sessionIndex].students.splice(idx, 1);
      saveRteData(newData);
    }
  };

  const handleStudentChange = (idx: number, field: 'name' | 'father', value: string) => {
    const newData = [...rteData];
    const sessionIndex = newData.findIndex(d => d.session === activeTab);
    if (sessionIndex !== -1) {
      newData[sessionIndex].students[idx][field] = value;
      setRteData(newData); // Don't save to localStorage on every keystroke
    }
  };

  const handleSaveList = () => {
    saveRteData(rteData);
    setIsEditingList(false);
  };

  const currentSessionData = rteData.find(d => d.session === activeTab);

  return (
    <section id="rte" className="py-24 bg-[#050B18] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative"
        >
          {isAdmin && !isEditing && (
            <button 
              onClick={() => {
                setRteText(settings.rteText);
                setIsEditing(true);
              }}
              className="absolute top-0 right-0 flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors"
            >
              <Edit2 size={14} /> Edit Description
            </button>
          )}
          {isAdmin && isEditing && (
            <button 
              onClick={handleSave}
              className="absolute top-0 right-0 flex items-center gap-2 text-xs bg-[#C5A059] text-black hover:bg-[#D5B069] px-3 py-1.5 rounded transition-colors z-20"
            >
              <Save size={14} /> Save Changes
            </button>
          )}

          <div className="inline-block px-4 py-1 border border-[#C5A059]/40 rounded-full text-[#C5A059] text-[10px] uppercase tracking-[0.2em] mb-4">
            Right to Education
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
            RTE Compliance & Information
          </h2>

          {isEditing ? (
            <textarea 
              value={rteText}
              onChange={(e) => setRteText(e.target.value)}
              className="w-full max-w-2xl mx-auto bg-white/10 text-white/80 p-4 rounded border border-[#C5A059]/50 text-sm mb-4 min-h-[100px]"
            />
          ) : (
            <p className="text-white/60 max-w-2xl mx-auto whitespace-pre-wrap mb-16">
              {settings.rteText}
            </p>
          )}
        </motion.div>

        {/* RTE Students List */}
        <div className="max-w-4xl mx-auto relative">
          {isAdmin && !isEditingList && (
            <button 
              onClick={() => setIsEditingList(true)}
              className="absolute top-0 right-0 flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors z-10"
            >
              <Edit2 size={14} /> Edit List
            </button>
          )}
          {isAdmin && isEditingList && (
            <div className="absolute top-0 right-0 flex gap-2 z-10">
              <button 
                onClick={handleAddSession}
                className="flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors"
              >
                <Plus size={14} /> Add Session
              </button>
              <button 
                onClick={handleSaveList}
                className="flex items-center gap-2 text-xs bg-[#C5A059] text-black hover:bg-[#D5B069] px-3 py-1.5 rounded transition-colors"
              >
                <Save size={14} /> Save List
              </button>
            </div>
          )}

          <div className="text-center mb-10 pt-8">
             <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#C5A059]/10 mb-4">
               <GraduationCap className="text-[#C5A059] w-6 h-6" />
             </div>
             <h3 className="text-2xl font-serif text-white">RTE Students List</h3>
             <p className="text-white/50 text-sm mt-2">Free Education Initiative</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {rteData.map((data) => (
              <div key={data.session} className="relative group">
                <button
                  onClick={() => setActiveTab(data.session)}
                  className={`px-6 py-2 rounded text-sm font-bold uppercase tracking-wider transition-colors ${
                    activeTab === data.session 
                      ? 'bg-[#C5A059] text-[#050B18]' 
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  Session {data.session}
                </button>
                {isAdmin && isEditingList && (
                  <button
                    onClick={() => handleDeleteSession(data.session)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>

          {currentSessionData && (
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0A192F] border border-white/5 rounded-sm overflow-hidden relative"
            >
              {isAdmin && isEditingList && (
                <div className="p-4 border-b border-white/5 flex justify-end">
                  <button 
                    onClick={handleAddStudent}
                    className="flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors"
                  >
                    <Plus size={14} /> Add Student
                  </button>
                </div>
              )}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-black/20 border-b border-white/10">
                      <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">S.N.</th>
                      <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Student Name</th>
                      <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">Father's Name</th>
                      {isAdmin && isEditingList && (
                        <th className="py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-[#C5A059] text-right">Actions</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {currentSessionData.students.map((student, idx) => (
                      <tr 
                        key={idx} 
                        className="border-b border-white/5 hover:bg-white/5 transition-colors"
                      >
                        <td className="py-4 px-6 text-sm text-white/40">{String(idx + 1).padStart(2, '0')}</td>
                        <td className="py-4 px-6 text-sm font-medium text-white/90">
                          {isEditingList ? (
                            <input 
                              value={student.name}
                              onChange={(e) => handleStudentChange(idx, 'name', e.target.value)}
                              className="bg-white/5 border border-white/10 rounded px-2 py-1 w-full text-white"
                            />
                          ) : (
                            student.name
                          )}
                        </td>
                        <td className="py-4 px-6 text-sm text-white/60">
                          {isEditingList ? (
                            <input 
                              value={student.father}
                              onChange={(e) => handleStudentChange(idx, 'father', e.target.value)}
                              className="bg-white/5 border border-white/10 rounded px-2 py-1 w-full text-white"
                            />
                          ) : (
                            student.father
                          )}
                        </td>
                        {isAdmin && isEditingList && (
                          <td className="py-4 px-6 text-right">
                            <button 
                              onClick={() => handleDeleteStudent(idx)}
                              className="text-red-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                    {currentSessionData.students.length === 0 && (
                      <tr>
                        <td colSpan={isAdmin && isEditingList ? 4 : 3} className="py-8 text-center text-white/50 text-sm">
                          No students added for this session yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
