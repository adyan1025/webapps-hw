"use strict";
const LoginForm = () => {
  const [email, setEmail] = React.useState("adyan.chowdhury@temple.edu");
  const [password, setPassword] = React.useState("Password123");
  const [userCard, setUserCard] = React.useState(null);
  const [errorMsg, setErrorMsg] = React.useState("");

  const handleSubmit = () => {
    setUserCard(null);
    setErrorMsg("");
    ajax_alt(
      "webUser/logon?user_email=" + email + "&user_password=" + password,
      function(dbObj) {
        if (dbObj.errorMsg.length > 0) {
          setErrorMsg(dbObj.errorMsg);
        } else {
          setUserCard(MakeUser({
            webUserId: dbObj.webUserId,
            userEmail: dbObj.userEmail,
            userImage: dbObj.userImage,
            birthday: dbObj.birthday,
            membershipFee: dbObj.membershipFee,
            userRoleId: dbObj.userRoleId,
            userRoleType: dbObj.userRoleType
          }));
        }
      },
      function(msg) {
        setErrorMsg(msg);
      }
    );
  };

  return (
    <div className="login">
        <div>
            <h2>Welcome to the Login Form.</h2>
            <p>Please type in your email and password to log in.</p>
        </div>
      <div className="login-form">
        <div>
          <span>Email Address: </span>
          <input type="text" placeholder="Username" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        </div>
        <div>
          <span>Password: </span>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}></input>
        </div>
        <button onClick={handleSubmit}>Submit</button>
      </div>
      {errorMsg && <div className="error">{errorMsg}</div>}
      <div className="user">
        {userCard && <ConvertEle ele={userCard} />}
      </div>
    </div>
  );
}