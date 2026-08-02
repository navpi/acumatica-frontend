import { Route, Switch } from "wouter";
import Organization from "./auth/Organization";
import Login from "./auth/Login";
import Warehouse from "./auth/Warehouse";

function App() {
  return (
    <div>
      <Switch>
        <Route path="/organization" component={Organization} />
        <Route path="/login" component={Login} />
        <Route path="/warehouse" component={Warehouse} />
        <Route>404</Route>
      </Switch>
    </div>
  );
}

export default App;
