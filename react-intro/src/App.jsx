
import './App.css'
import Message from './components/Message'
import Info from './components/Info'
import { Student } from './components/Student'
import Product from './components/Product'
import StudentClass from './components/StudentClass'
import Navbar from './components/Navbar'

function App() {

  const hobbies = ['Reading', 'Traveling', 'Gaming'];

  return (
    <>
      <Navbar name="My Website" links={['Home', 'About', 'Services', 'Contact']} />
      <Message />
      <Info /><hr />
      <Student name="John Doe" email="john.doe@example.com" age={35} isStudent={false} hobbies={hobbies} />
      <Student name="Jane Smith" email="jane.smith@example.com" age={28} isStudent={true} hobbies={hobbies} />
      <Product name="Laptop" price={999.99} category="Electronics" />
      <Product name="Coffee Maker" price={49.99} category="Home Appliances" />
      <StudentClass name="Alice Johnson" email="alice.johnson@example.com" age={30} isStudent={true} hobbies={hobbies} />

      <div className='bg-gray-100 p-4 mx-5 rounded-lg shadow-md mt-4 text-center text-blue-600 font-bold text-2xl '>

        Hey There
      </div>
    </>
  )
}

export default App
