import { Component } from "react";
import Comp1 from "./Components/Comp1";
import ResultManagement from "./Components/ResultManagement";
import { ToastContainer, toast } from 'react-toastify';
class App extends Component {
  render() {
    return (
      <>
        {/* <Comp1 /> */}
        <ToastContainer />

        <ResultManagement/>
      </>
    );
  }
}

export default App;
