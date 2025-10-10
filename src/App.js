import NavBar from './components/NavBar/navbar';
import Intro from './components/Intro/intro';
import Skill from './components/Skill/skill';
import Project from './components/Project/project';
import Contacts from './components/Contacts/contacts';
function App() {
  return (
    <div className="App">
      <NavBar />
      <Intro />
      <Skill />
      <Project />
      <Contacts />
    </div>
  );
}

export default App;
