"use strict";
function GetProfileR() {
  const [userCard, setUserCard] = React.useState(null);
  const [errorMsg, setErrorMsg] = React.useState("");

  React.useEffect(() => {
    ajax_alt(
      "webUser/getProfile",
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
      function(msg) { setErrorMsg(msg); }
    );
  }, []);

  return (
    <div className="login">
      {errorMsg && <div className="error">{errorMsg}</div>}
      {userCard && <ConvertEle ele={userCard} />}
    </div>
  );
}