import "./App.css";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
import Timer from "./components/Timer";


function App() {
    return (
        <div className="App">
            <h1>Timer App</h1>
            <h1>Date till d-day</h1>
            <p>
                {dayjs('2026-12-13').diff(dayjs(), 'day')} days remaining
            </p>
            <Timer />
        </div>
    );
}

export default App;
