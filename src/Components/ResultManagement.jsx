import "./Style.css";
import React, { Component } from "react";
import { toast } from "react-toastify";

class ResultManagement extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      html: "",
      css: "",
      js: "",
      tailwindcss: "",
      React: "",
      github: "",
      total: "",
      percentage: "",
      grade: "",
      result: "",
      remarks: "",
    };
  }

  calculateResult = () => {
    let htmlMarks = Number(this.state.html);
    let cssMarks = Number(this.state.css);
    let jsMarks = Number(this.state.js);
    let tailwindcssMarks = Number(this.state.tailwindcss);
    let ReactMarks = Number(this.state.React);
    let githubMarks = Number(this.state.github);

    if (
      isNaN(htmlMarks) ||
      isNaN(cssMarks) ||
      isNaN(jsMarks) ||
      isNaN(tailwindcssMarks) ||
      isNaN(ReactMarks) ||
      isNaN(githubMarks)
    ) {
      toast.error("Invalid Marks");
      return;
    } else if (
      htmlMarks <= 0 ||
      cssMarks <= 0 ||
      jsMarks <= 0 ||
      tailwindcssMarks <= 0 ||
      ReactMarks <= 0 ||
      githubMarks <= 0
    ) {
      toast.error("Marks cannot be negative");
      return;
    } else if (
      htmlMarks >= 100 ||
      cssMarks >= 100 ||
      jsMarks >= 100 ||
      tailwindcssMarks >= 100 ||
      ReactMarks >= 100 ||
      githubMarks >= 100
    ) {
      toast.error("Marks cannot exceed 100");
      return;
    }

    let total =
      htmlMarks +
      cssMarks +
      jsMarks +
      tailwindcssMarks +
      ReactMarks +
      githubMarks;

    let percentage = (total / 600) * 100;

    let grade = "";
    let result = "";
    let remarks = "";

    if (
      htmlMarks < 33 ||
      cssMarks < 33 ||
      jsMarks < 33 ||
      tailwindcssMarks < 33 ||
      ReactMarks < 33 ||
      githubMarks < 33
    ) {
      result = "Fail";
      grade = "F";
      remarks = "Needs Improvement";
    } else {
      result = "Pass";
      if (percentage >= 90) {
        grade = "A+";
        remarks = "Outstanding";
      } else if (percentage >= 80) {
        grade = "A";
        remarks = "Excellent";
      } else if (percentage >= 70) {
        grade = "B";
        remarks = "Very Good";
      } else if (percentage >= 60) {
        grade = "C";
        remarks = "Good";
      } else if (percentage >= 50) {
        grade = "D";
        remarks = "Average";
      } else {
        grade = "P";
        remarks = "Needs Improvement";
      }
    }

    this.setState({
      total,
      percentage: percentage.toFixed(2),
      grade,
      result,
      remarks,
    });
  };

  render() {
    return (
      <div id="Result-Box">
        <h1>Result Management System</h1>
        <input
          type="text"
          placeholder="Enter Student Name"
          value={this.state.name}
          onChange={(e) => this.setState({ name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Html Marks"
          value={this.state.html}
          onChange={(e) => this.setState({ html: e.target.value })}
        />
        <input
          type="number"
          placeholder="Css Marks"
          value={this.state.css}
          onChange={(e) => this.setState({ css: e.target.value })}
        />
        <input
          type="number"
          placeholder="Js Marks"
          value={this.state.js}
          onChange={(e) => this.setState({ js: e.target.value })}
        />
        <input
          type="number"
          placeholder="Tailwind Marks"
          value={this.state.tailwindcss}
          onChange={(e) => this.setState({ tailwindcss: e.target.value })}
        />
        <input
          type="number"
          placeholder="React Marks"
          value={this.state.React}
          onChange={(e) => this.setState({ React: e.target.value })}
        />
        <input
          type="number"
          placeholder="Github Marks"
          value={this.state.github}
          onChange={(e) => this.setState({ github: e.target.value })}
        />
        <button onClick={this.calculateResult}>Calculate Result</button>

        {this.state.result && (
          <div id="result-card">
            <h2>Student Result</h2>
            <p>
              <strong>Name:</strong>
              {this.state.name}
            </p>
            <p>
              <strong>Total:</strong>
              {this.state.total} / 600
            </p>
            <p>
              <strong>Percentage:</strong>
              {this.state.percentage}%
            </p>
            <p>
              <strong>Grade:</strong>
              {this.state.grade}
            </p>
            <p>
              <strong>Result:</strong>
              {this.state.result}
            </p>
            <p>
              <strong>Remarks:</strong>
              {this.state.remarks}
            </p>
          </div>
        )}
      </div>
    );
  }
}
export default ResultManagement;
