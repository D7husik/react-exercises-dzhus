import { useState } from 'react'
import StudentCard from './StudentCard'

function StudentFilter({ students }) {
  const [showOnlyGroup, setShowOnlyGroup] = useState('all');

  const filteredStudents = showOnlyGroup === 'all' 
    ? students 
    : students.filter(s => s.group === showOnlyGroup);

  const groups = ['all', ...new Set(students.map(s => s.group))];

  return (
    <div style={{ padding: '20px' }}>
      <h2>Student Filter</h2>
      <div style={{ marginBottom: '20px' }}>
        {groups.map(group => (
          <button 
            key={group}
            onClick={() => setShowOnlyGroup(group)}
            style={{
              padding: '10px 20px',
              margin: '5px',
              backgroundColor: showOnlyGroup === group ? '#007bff' : '#e9ecef',
              color: showOnlyGroup === group ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {group.toUpperCase()}
          </button>
        ))}
      </div>
      <div>
        {filteredStudents.map(student => (
          <StudentCard 
            key={student.id}
            name={student.name}
            group={student.group}
            track={student.track}
          />
        ))}
      </div>
    </div>
  );
}

export default StudentFilter;