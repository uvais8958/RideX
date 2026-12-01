import React, { useContext } from 'react'
import {Routes,Route} from 'react-router-dom';
import Start from './Pages/Start'
import UserLogin from './Pages/UserLogin';
import UserSignup from './Pages/UserSignup';
import UserLogout from './Pages/UserLogout';
import CaptainLogin from './Pages/CaptainLogin';
import CaptainSignup from './Pages/CaptainSignup';
import Home from './Pages/Home';

import { UserDataContext } from './context/UserContext';
import UserProtectWrapper from './Pages/UserProtectWrapper';
import CaptainHome from './Pages/CaptainHome';
import CaptainProtectWrapper from './Pages/CaptainProtectWrapper';
import Riding from './Pages/Riding';
import CaptainRiding from './Pages/CaptainRiding'

const App = () => {
 const ans= useContext(UserDataContext)
 console.log(ans);
  return (
    <div>
      <Routes>
        <Route path="/" element={<Start/>} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/riding" element={<Riding/>} />
        <Route path="/captain-riding" element={<CaptainRiding/>} />
        <Route path="/signup" element={<UserSignup />} />
        <Route path="/captain-login" element={<CaptainLogin />} />
        <Route path="/captain-signup" element={<CaptainSignup />} />
        <Route path=  "/home" element={
         < UserProtectWrapper>
         <Home/>
         </UserProtectWrapper>
        }/>
        <Route path='/user/logout' element={
          <UserProtectWrapper>
            <UserLogout/>
          </UserProtectWrapper>
        }/>

        
        <Route path='/captain-home' element={
          <CaptainProtectWrapper>
            <CaptainHome/>
          </CaptainProtectWrapper>
        }/>

      </Routes>
    </div>
  )
}

export default App
