import { Component } from "react";

class Comp1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      msg: "Hello",
      count: 0,
    };
  }

  changeMsg = () => this.setState({ msg: "Bye!!" });
  increment2 = () => this.setState({ count: this.state.count + 2 });

  render() {
    return (
      <>
        <h1>State in Class Compopnent</h1>
        <h3>{this.state.msg}</h3>
        <button onClick={this.changeMsg}>Change msg</button>
        <h5>{this.state.count}</h5>
        <button onClick={this.increment2}>Incr</button>
      </>
    );
  }
}

export default Comp1;
