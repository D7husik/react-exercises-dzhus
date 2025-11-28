import Hello from './components/Hello'
import CourseInfo from './components/CourseInfo'
import StudentCard from './components/StudentCard'
import PrimaryButton from './components/PrimaryButton'
import Card from './components/Card'
import Layout from './components/Layout'
import StudentList from './components/StudentList'
import Menu from './components/Menu'
import Counter from './components/Counter'
import CourseDetails from './components/CourseDetails'
import LivePreview from './components/LivePreview'
import TodoInput from './components/ToDoProject/ToDoInput'
import TodoList from './components/ToDoProject/ToDoList'
import TodoApp from './components/ToDoProject/ToDoApp'
import StudentFilter from './components/StudentFilter'


const students = [
  { id: 1, name: "Aida", group: "SE-101", track: "Front-end" },
  { id: 2, name: "Nurlan", group: "SE-102", track: "Back-end" },
  { id: 3, name: "Dastan", group: "SE-103", track: "DevOps" },
];

const menuLinks = ["Home", "Courses", "About", "Contact"];






function App() {
  return (
    <div>
      <Layout>
  <h2>Welcome, students!</h2>
  <p>This is your dashboard.</p>
      <Hello />
      <CourseInfo />
      <StudentCard name="Aida" group="SE-101" track="Front-end" />
      <StudentCard name="Nurlan" group="SE-102" track="Back-end" />
      <StudentCard name="Dastan" group="SE-103" track="DevOps" />


      <PrimaryButton label="Login" type="primary" />
      <PrimaryButton label="Register" type="secondary" />
      <PrimaryButton label="Submit" type="primary" />

      <Card>
      <h3>Important Notice</h3>
      <p>Classes are online this Friday.</p>
      </Card>

      <Card>
        <StudentCard name="Aida" group="SE-101" track="Front-end" />
      </Card>
      <StudentList students={students} />
      <Menu links={menuLinks} />

       <section style={{ margin: '30px 0' }}>
        <Counter />
      </section>
      
      <CourseDetails />

      <LivePreview />

      <TodoApp />



      <section style={{ margin: '30px 0' }}>
        <StudentFilter students={students} />
      </section>

      
      
      





  </Layout>
      
    </div>
  );
}
export default App;