import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Content from "./Content";

function Spinner({ loading }) {
  return (
    <div
      className={`spinner-border position-absolute z-1 top-50 start-50 ${loading ? "" : "d-none"}`}
      style={{width: "3rem", height: "3rem"}}
      role="status"
    >
      <span className="visually-hidden">Loading...</span>
    </div>
  );
}

export default function Layout() {
  const [readMe, setReadMe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  return (
    <>
      <Spinner loading={loading} />
      <div className="app-wrapper">
        <Header />
        <Sidebar
          setLoading={setLoading}
          setReadMe={setReadMe}
          setShowAlert={setShowAlert}
        />
        <Content readMe={readMe} showAlert={showAlert} />
      </div>
    </>
  );
}
