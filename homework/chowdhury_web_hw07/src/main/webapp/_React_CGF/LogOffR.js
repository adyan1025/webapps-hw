"use strict";
function LogOffR() {
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    ajax_alt(
      "webUser/logoff",
      function(dbObj) { setMessage(dbObj.errorMsg); },
      function(msg) { setMessage(msg); }
    );
  }, []);

  return (
    <div className="login">
      {message && <div>{message}</div>}
    </div>
  );
}