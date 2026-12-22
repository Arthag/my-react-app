import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Student from './components/Student';
import studentList from './storage/staticStudents.js';
import DynamicStudent from './components/DynamicStudent';
import Survey from './components/Survey';
import Lightbulb from './components/Lightbulb.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer';

/*
Student is for Displaying Data from an API
DynamicStudent is for rendering Lists
*/

function App() {
  const graduated = {headline: 'Graduaded', students: studentList.filter((student) => student.graduate)};
  const notGraduated = {headline: 'Not graduaded', students: studentList.filter((student) => !student.graduate)};
  const [page, setPage] = useState("home");
  
  return (
    <>
      <Header setPage={setPage} />
      <main>
        {page === "home" && (<><Hero content={heroContent} /><Hero/></>)}
        {page === "students" && 
          (<><Student />
          <DynamicStudent {...graduated}/>
          <DynamicStudent {...notGraduated}/>
          </>)}
        {page === "survey" && <Survey />}
        {page === "lightbulb" && <Lightbulb/>}
        {page === "contact" && <Contact/>}
        <Services />
        
        
        

      </main>
      <Footer />
    </>
  )
}

const heroContent = [
  {id: 1, content: "Now we start with React"},
  {id: 2, content: "Some is still confusing"},
];

export default App
