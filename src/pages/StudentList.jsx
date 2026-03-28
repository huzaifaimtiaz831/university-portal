export default function StudentList({ students }) {
  return (
    <div className="animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 border-b border-darkblue-800 pb-2 text-white">Student Directory</h2>
      <div className="overflow-x-auto rounded-lg border border-darkblue-800 shadow-[0_0_20px_rgba(0,0,0,0.5)] bg-darkblue-900/30 backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-darkblue-900 text-darkblue-400">
              <th className="p-4 border-b border-darkblue-800">ID</th>
              <th className="p-4 border-b border-darkblue-800">Name</th>
              <th className="p-4 border-b border-darkblue-800">Major</th>
              <th className="p-4 border-b border-darkblue-800">GPA</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr><td colSpan="4" className="p-4 text-center text-gray-500">No students enrolled yet.</td></tr>
            ) : (
              students.map((student, index) => (
                <tr key={student.id} className="hover:bg-darkblue-900/50 transition-colors border-b border-darkblue-800/50 last:border-0">
                  <td className="p-4 font-mono text-gray-400">#{student.id}</td>
                  <td className="p-4 font-medium text-gray-200">{student.name}</td>
                  <td className="p-4 text-gray-400">{student.major}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${student.gpa >= 3.5 ? 'bg-green-900/50 text-green-400' : 'bg-yellow-900/50 text-yellow-400'}`}>
                      {student.gpa}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}