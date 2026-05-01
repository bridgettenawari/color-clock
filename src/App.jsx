import "./App.css";
import { format, compareAsc } from "date-fns";

function App() {
	return (
    <>
		<div className="clock">
			<div className="text">
				<p>TODAY'S DATE:</p>
			</div>
			<div className="time">
				{/*use javascript to write the date*/}
				<p>
          {format(new Date(), "MM/dd/yyyy h:mm a")}
          </p>
			</div>
		</div>
    </>
	);
}

export default App;
