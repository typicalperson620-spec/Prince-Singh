import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Trophy, Star, Edit2, Save, Plus, Trash2 } from 'lucide-react';
import { useAdmin } from '../contexts/AdminContext';
import { useSettings } from '../contexts/SettingsContext';

export function ResultList() {
  const { isAdmin } = useAdmin();
  const { settings, updateSettings } = useSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [editedResults, setEditedResults] = useState(settings.results);

  const handleSave = () => {
    updateSettings({ results: editedResults });
    setIsEditing(false);
  };

  const handleAddResult = () => {
    setEditedResults([...editedResults, { year: "Year", exam: "Exam Name", toppers: ["Student Name (Score%)"], passRate: "100%" }]);
  };

  const handleDeleteResult = (index: number) => {
    const newResults = [...editedResults];
    newResults.splice(index, 1);
    setEditedResults(newResults);
  };

  const handleChange = (index: number, field: string, value: string) => {
    const newResults = [...editedResults];
    (newResults[index] as any)[field] = value;
    setEditedResults(newResults);
  };

  const handleTopperChange = (resultIndex: number, topperIndex: number, value: string) => {
    const newResults = [...editedResults];
    newResults[resultIndex].toppers[topperIndex] = value;
    setEditedResults(newResults);
  };

  return (
    <section id="result-list" className="py-24 bg-[#0A192F] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 relative"
        >
          {isAdmin && !isEditing && (
            <button 
              onClick={() => {
                setEditedResults([...settings.results]);
                setIsEditing(true);
              }}
              className="absolute top-0 right-0 flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors"
            >
              <Edit2 size={14} /> Edit Results
            </button>
          )}
          {isAdmin && isEditing && (
            <div className="absolute top-0 right-0 flex gap-2">
              <button 
                onClick={handleAddResult}
                className="flex items-center gap-2 text-xs bg-white/10 hover:bg-[#C5A059] hover:text-black px-3 py-1.5 rounded transition-colors z-20"
              >
                <Plus size={14} /> Add Result
              </button>
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 text-xs bg-[#C5A059] text-black hover:bg-[#D5B069] px-3 py-1.5 rounded transition-colors z-20"
              >
                <Save size={14} /> Save Changes
              </button>
            </div>
          )}

          <div className="inline-block px-4 py-1 border border-[#C5A059]/40 rounded-full text-[#C5A059] text-[10px] uppercase tracking-[0.2em] mb-4">
            Academic Excellence
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
            Outstanding Results
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Our students consistently achieve top ranks in board examinations, reflecting our commitment to quality education.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {(isEditing ? editedResults : settings.results).map((result, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-[#050B18] border border-white/5 p-8 relative overflow-hidden group"
            >
              {isEditing && (
                <button 
                  onClick={() => handleDeleteResult(idx)}
                  className="absolute top-2 right-2 p-2 bg-red-500 hover:bg-red-600 text-white rounded z-20 transition-colors"
                  title="Delete Result"
                >
                  <Trash2 size={14} />
                </button>
              )}
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Trophy size={100} />
              </div>
              
              <div className="relative z-10">
                {isEditing ? (
                  <input 
                    value={result.year}
                    onChange={(e) => handleChange(idx, 'year', e.target.value)}
                    className="bg-white/10 text-[#C5A059] font-serif text-2xl mb-2 w-full p-1 border border-white/20 rounded"
                    placeholder="Year"
                  />
                ) : (
                  <div className="text-[#C5A059] font-serif text-2xl mb-2">{result.year}</div>
                )}

                {isEditing ? (
                  <input 
                    value={result.exam}
                    onChange={(e) => handleChange(idx, 'exam', e.target.value)}
                    className="bg-white/10 text-white font-medium text-xl mb-6 w-full p-1 border border-white/20 rounded"
                    placeholder="Exam Name"
                  />
                ) : (
                  <h3 className="text-xl font-medium text-white mb-6">{result.exam}</h3>
                )}
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-sm font-bold uppercase tracking-wider text-white/40">Top Performers</div>
                    {isEditing && (
                      <button 
                        onClick={() => {
                          const newResults = [...editedResults];
                          newResults[idx].toppers.push("New Topper");
                          setEditedResults(newResults);
                        }}
                        className="text-[#C5A059] hover:text-white"
                      >
                        <Plus size={14} />
                      </button>
                    )}
                  </div>
                  {result.toppers.map((topper, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Star size={14} className="text-[#C5A059] shrink-0" />
                      {isEditing ? (
                        <div className="flex w-full gap-2">
                          <input 
                            value={topper}
                            onChange={(e) => handleTopperChange(idx, i, e.target.value)}
                            className="bg-white/10 text-white/80 w-full p-1 border border-white/20 rounded text-sm"
                          />
                          <button 
                            onClick={() => {
                              const newResults = [...editedResults];
                              newResults[idx].toppers.splice(i, 1);
                              setEditedResults(newResults);
                            }}
                            className="text-red-400 hover:text-red-500"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-white/80">{topper}</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                  <div className="w-12 h-12 rounded-full bg-[#C5A059]/10 flex items-center justify-center">
                    <Award className="text-[#C5A059]" size={24} />
                  </div>
                  <div className="flex-grow">
                    {isEditing ? (
                      <input 
                        value={result.passRate}
                        onChange={(e) => handleChange(idx, 'passRate', e.target.value)}
                        className="bg-white/10 text-white font-serif text-3xl w-full p-1 border border-white/20 rounded mb-1"
                        placeholder="Pass Rate"
                      />
                    ) : (
                      <div className="text-3xl font-serif text-white">{result.passRate}</div>
                    )}
                    <div className="text-[10px] uppercase tracking-widest text-white/50">Pass Rate</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
