import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    axios.get("http://localhost:4000/api/data")
      .then(res => {
        setData(res.data.data);
      })
      .catch(err => {
        console.log(err);
      });
  }, []);

  return (
    // <h1>{data}</h1>
     <div>
      <h1>Hello Frontend Branch 🚀</h1>
    </div>
  );
}

export default App;