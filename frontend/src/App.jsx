import React from 'react';
import {Route, Routes} from 'react-router-dom'
import Start from './pages/Start'
import Userlogin from './pages/Userlogin';
import Usersignup from './pages/Usersignup';
import Captainlogin from './pages/Captainlogin';
import Captainsignup from './pages/Captainsignup';
import Home from './pages/Home';
import UserProtectWrapper from './pages/UserProtectWrapper';
import Userlogout from './pages/Userlogout';
import CaptainHome from './pages/CaptainHome';
import CaptainProtectWrapper from './pages/CaptainProtectWrapper';
import Activity from './pages/Activity';
import Profile from './pages/Profile';
import Riding from './pages/Riding';
import CaptainRiding from './pages/CaptainRiding';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import AdminRegister from './pages/AdminRegister';
import CaptainActivity from './components/CaptainActivity';
import CaptainProfile from './pages/CaptainProfile';


const App = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<Start/>}/>
        <Route path='/login' element={<Userlogin/>}/> 
        <Route path='/riding' element={<Riding/>}/> 
        <Route path='/captain-riding' element={<CaptainRiding/>}/> 
        <Route path='/register' element={<Usersignup/>}/>
        <Route path='/captain-login' element={<Captainlogin/>}/>
        <Route path='/captain-register' element={<Captainsignup/>}/>
        <Route path='/captain-activity' element={<CaptainActivity/>}/>
        <Route path='/captain-profile' element={<CaptainProfile/>}/>

        <Route path='/admin-login' element={<AdminLogin/>}/>
        <Route path='/admin-register' element={<AdminRegister/>}/>
        <Route path='/admin' element={<Admin/>}/>
        <Route path='/book' element={
          <UserProtectWrapper>
            <Home/>
          </UserProtectWrapper>
        }/>

       <Route path='/activity' element={
          <UserProtectWrapper>
            <Activity/>
          </UserProtectWrapper>
        }/>

<Route path='/profile' element={
          <UserProtectWrapper>
            <Profile/>
          </UserProtectWrapper>
        }/>

        <Route path='/logout' element={
          <UserProtectWrapper>
            <Userlogout/>
          </UserProtectWrapper>
        }/>

        <Route path='/captain-home' element={ 
          <CaptainProtectWrapper>
             <CaptainHome/>
            </CaptainProtectWrapper>
        }/>

      </Routes>
    </div>
   );
}

export default App;