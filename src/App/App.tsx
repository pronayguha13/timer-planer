import "./App.css";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
import { Flex } from "antd";
import Timer from "../components/Timer";
import Card from "../components/Card";

function App() {
  return (
    <div className="App">
      <Flex justify="center" align="center" vertical gap={16}>
        <Card createNewView={true} />
        <Timer />
      </Flex>
    </div>
  );
}

export default App;
