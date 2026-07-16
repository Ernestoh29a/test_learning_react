import { Alert, Button } from "./components/Button";
import { useState } from "react";

function App() {
  const [alertVisible, setAlertVisible] = useState(false);
  return (
    <div>
      {alertVisible && (
        <Alert
          onClose={() => setAlertVisible(false)}
          color="primary"
          dismissible
          fade
        >
          my alert
        </Alert>
      )}
      <Button color="primary" onClick={() => setAlertVisible(true)}>
        Click me
      </Button>
    </div>
  );
}
export default App;
