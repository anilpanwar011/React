
import './App.css'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

function App() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
       <div className='img'>
         <Button variant="primary" onClick={handleShow} className='btn' >
         offcanvas
      </Button>
       </div>

      <Offcanvas show={show} onHide={handleClose}  placement="end" backdrop="static">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Offcanvas</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          JSX lets you put markup into JavaScript. Curly braces let you “escape back” into 
          JavaScript so that you can embed some variable
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default App
