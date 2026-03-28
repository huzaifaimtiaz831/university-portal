export default function Profiles({ students }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 border-b border-darkblue-800 pb-2 text-white">Student Profiles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.length === 0 ? (
          <p className="text-gray-500">No profiles to display.</p>
        ) : (
          students.map(student => (
            <div key={student.id} className="bg-darkblue-900/40 border border-darkblue-800 p-6 rounded-xl shadow-lg hover:shadow-[0_0_25px_rgba(58,134,255,0.2)] hover:-translate-y-1 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-darkblue-400 to-blue-800 rounded-full flex items-center justify-center mb-4 text-xl font-black text-black">
                {student.name.charAt(0)}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{student.name}</h3>
              <p className="text-darkblue-400 font-medium mb-3">{student.major}</p>
              <div className="flex justify-between items-center text-sm border-t border-darkblue-800 pt-3">
                <span className="text-gray-400">ID: #{student.id}</span>
                <span className="font-mono bg-black px-2 py-1 rounded text-gray-300">GPA: {student.gpa}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}