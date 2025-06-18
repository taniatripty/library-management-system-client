import React, { use } from 'react';
import { Authcontex } from '../Contex/Authcontex';
import { Navigate, useLocation } from 'react-router';
import Loading from '../Loading/Loading';

const PrivateRoute = ({children}) => {
    
    const location=useLocation()
    const {user,loading}=use(Authcontex)

    if(loading){
       return <Loading></Loading>
    }
    if(user && user.email){
        return children
    }
    return  <Navigate state={location.pathname} to='/login'></Navigate> 
};

export default PrivateRoute;