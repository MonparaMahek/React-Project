import Navbar from './Navbar'
interface props {
    children : React.ReactNode;
}

const Layout = ({children} : props) => {
  return (
    <>
        <Navbar/>
        <div>
            {children}
        </div>
    </>
  )
}

export default Layout