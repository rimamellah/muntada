import { Route,Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Footer from './componets/Footer'
import SignUpForm from './pages/SignUpForm'
import SignUp from './pages/SingUp'
import UserProfile from './pages/UserProfile'
import Topics from './pages/Topics'
import Competitions from './pages/Competitions'
import Library from './pages/Library'
import Projects from './pages/Projects'
import TopicsPost from './pages/TopicsPost'
import Inquiry from './componets/Admin/Inquiry'
import Posts from './componets/Admin/Posts'
import UserManagement from './componets/Admin/UserManagement'
import ControlPanel from'./componets/Admin/ControlPanel'
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/SignUpForm" element={ <SignUpForm/>} />
          <Route path="/SignUp" element={   <SignUp/>} />
         <Route path="/UserProfile" element={ <UserProfile/>  } />
         <Route path='/TopicsPost' element={<TopicsPost/>}/>
         <Route path='/Topics' element={<Topics/>}/>
        <Route path='/Competitions' element={<Competitions/>}/>
         <Route path='/Libary' element={<Library/>}/>
         {/* <Route path='/projects' element={<Projects/>}/> */}
        <Route path='/ControlPanel' element={<ControlPanel/>}/>
        <Route path='/UserManagement' element={<UserManagement/>}/>
        <Route path='/Posts' element={<Posts/>}/>
        <Route path='/Inquiry' element={<Inquiry/>}/>




      </Routes>
  <Footer/>
    </>
  )
}

export default App
