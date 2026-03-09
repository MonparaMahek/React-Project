import { Outlet } from 'react-router-dom'
import AuthProvider from '../auth/authProvider'
import Layout from './Layout'

const Protected = () => {
    return (
        <AuthProvider>
            <Layout>
                <Outlet />
            </Layout>
        </AuthProvider>
    )
}

export default Protected