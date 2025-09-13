
import './App.css'
import Footer from './comman/footer'
import Header from './comman/Header'

function App() {
  

  return (
    <>
    <Header/>
    <section>
     <h1> OUR CORE SERVICES</h1>

     <div className='main'>
      
     <Cards/>
     <Cards/>
     <Cards/>
     <Cards/>

    

      

     </div>
    </section>
    <Footer/>
    </>
  )
}

export default App

const Cards=()=>{
  return(
    <>
  <div className="box">
        <img src="https://packshifts.in/images/house-shifting.jpg" alt="" />
        <h3>house shifting</h3>
        <p>We are one of the most trusted packers and movers Across Gujarat.
           We are happy to answer all of your questions with no obligations.
            Packshifts Packers & Movers offers highly reliable and swift goods 
            packing services which are carried out by trained professionals.
             Packshifts offers custom designed packaging material for packing and the safe transportation of goods.</p>
      </div>
    </>
  )

}
