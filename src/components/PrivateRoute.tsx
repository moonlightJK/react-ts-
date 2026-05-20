import {Navigate,Outlet} from 'react-router-dom'

export default function PrivateRoute(){
    const token = localStorage.getItem('token')
    console.log('PrivateRoute 检查 token:', token, '是否存在:', token !== null)

    return token ? <Outlet/> : <Navigate to='/login' replace/>
}

