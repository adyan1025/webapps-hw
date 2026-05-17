"use strict";

function UserInsertOrUpdate(props) {

    console.log("props:", props);
    console.log("pathname:", props && props.location && props.location.pathname);

    // Determine if this is insert or update by checking the URL for ":"
    var action = "insert";
    var id = "";
    var url = props.location.pathname;
    console.log("url that invoked UserInsertOrUpdate: " + url);
    if (props.match && props.match.params && props.match.params.id) {
        id = props.match.params.id;
        console.log("update mode, id = " + id);
        action = "update";
    } else {
        console.log("insert mode");
    }

    const [formData, setFormData] = React.useState({
        webUserId: "",
        userEmail: "",
        userPassword: "",
        userPassword2: "",
        userImage: "",
        birthday: "",
        membershipFee: "",
        userRoleId: "",
        userRoleType: "",
        errorMsg: ""
    });

    const [errors, setErrors] = React.useState({
        webUserId: "",
        userEmail: "",
        userPassword: "",
        userPassword2: "",
        userImage: "",
        birthday: "",
        membershipFee: "",
        userRoleId: "",
        errorMsg: ""
    });

    const [roles, setRoles] = React.useState([]);

    // Track loading state for role list and user record separately (parallel AJAX)
    const [isLoadingRoleList, setIsLoadingRoleList] = React.useState(true);
    const [isLoadingUser, setIsLoadingUser] = React.useState(true);
    const [isLoadingSave, setIsLoadingSave] = React.useState(false);

    React.useEffect(() => {

        // AJAX call 1: get role list
        ajax_alt("role/getAll",
            function(jsObj) {
                if (jsObj.dbError && jsObj.dbError.length > 0) {
                    setErrors(prev => ({ ...prev, userRoleId: jsObj.dbError }));
                } else {
                    setRoles(jsObj.roleList || []);
                }
                setIsLoadingRoleList(false);
            },
            function(errMsg) {
                setErrors(prev => ({ ...prev, errorMsg: "Failed to load roles: " + errMsg }));
                setIsLoadingRoleList(false);
            }
        );

        // AJAX call 2: if update, get the user record to pre-populate the form
        if (action === "update") {
            ajax_alt("webUser/getById?userId=" + id,
                function(jsObj) {
                    if (jsObj.errorMsg && jsObj.errorMsg.length > 0) {
                        setErrors(prev => ({ ...prev, errorMsg: jsObj.errorMsg }));
                    } else {
                        // Convert birthday from YYYY-MM-DD to MM/DD/YYYY for the validator
                        if (jsObj.birthday && jsObj.birthday.length > 0) {
                            const parts = jsObj.birthday.split("-");
                            if (parts.length === 3) {
                                jsObj.birthday = parts[1] + "/" + parts[2] + "/" + parts[0];
                            }
                        }
                        setFormData(jsObj);
                    }
                    setIsLoadingUser(false);
                },
                function(errMsg) {
                    setErrors(prev => ({ ...prev, errorMsg: "Failed to load user: " + errMsg }));
                    setIsLoadingUser(false);
                }
            );
        } else {
            setIsLoadingUser(false); // insert mode: nothing to pre-load
        }

    }, []);

    function handleChange(e) {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    }

    function save() {
        setIsLoadingSave(true);
        var inputData = encodeURIComponent(JSON.stringify({
            webUserId: formData.webUserId,
            userEmail: formData.userEmail,
            userPassword: formData.userPassword,
            userPassword2: formData.userPassword2,
            userImage: formData.userImage,
            birthday: formData.birthday,
            membershipFee: formData.membershipFee,
            userRoleId: formData.userRoleId
        }));

        // "action" is either "insert" or "update" — matches @RequestMapping on server
        ajax_alt("webUser/" + action + "?jsonData=" + inputData,
            function(jsObj) {
                if (jsObj.errorMsg.length === 0) {
                    jsObj.errorMsg = "Record Saved!";
                }
                setErrors(jsObj);
                setIsLoadingSave(false);
            },
            function(errMsg) {
                setErrors(prev => ({ ...prev, errorMsg: "Ajax call failed: " + errMsg }));
                setIsLoadingSave(false);
            }
        );
    }

    if (isLoadingRoleList || isLoadingUser || isLoadingSave) {
        return <div>...Loading...</div>;
    }

    return (
        <div className="insertArea">
            <div>
                <h3>{action === "update" ? "Update User" : "Register New User"}</h3>
                <table>
                    <tbody>
                        <tr>
                            <td>User ID</td>
                            <td>
                                <input type="text" value={action === "update" ? formData.webUserId : "(auto)"} disabled />
                            </td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>Email Address</td>
                            <td><input type="text" id="userEmail" value={formData.userEmail} onChange={handleChange} /></td>
                            <td className="error">{errors.userEmail}</td>
                        </tr>
                        <tr>
                            <td>Password</td>
                            <td><input type="password" id="userPassword" value={formData.userPassword} onChange={handleChange} /></td>
                            <td className="error">{errors.userPassword}</td>
                        </tr>
                        <tr>
                            <td>Retype Password</td>
                            <td><input type="password" id="userPassword2" value={formData.userPassword2} onChange={handleChange} /></td>
                            <td className="error">{errors.userPassword2}</td>
                        </tr>
                        <tr>
                            <td>Image URL</td>
                            <td><input type="text" id="userImage" value={formData.userImage} onChange={handleChange} /></td>
                            <td className="error">{errors.userImage}</td>
                        </tr>
                        <tr>
                            <td>Birthday</td>
                            <td><input type="text" id="birthday" value={formData.birthday} onChange={handleChange} /></td>
                            <td className="error">{errors.birthday}</td>
                        </tr>
                        <tr>
                            <td>Membership Fee</td>
                            <td><input type="text" id="membershipFee" value={formData.membershipFee} onChange={handleChange} /></td>
                            <td className="error">{errors.membershipFee}</td>
                        </tr>
                        <tr>
                            <td>User Role</td>
                            <td>
                                <select id="userRoleId" value={formData.userRoleId} onChange={handleChange}>
                                    <option value="">-- Select a Role --</option>
                                    {roles.map(r => (
                                        <option key={r.userRoleId} value={r.userRoleId}>
                                            {r.userRoleType}
                                        </option>
                                    ))}
                                </select>
                            </td>
                            <td className="error">{errors.userRoleId}</td>
                        </tr>
                        <tr>
                            <td><button onClick={save}>Save</button></td>
                            <td className="error" colSpan="2" dangerouslySetInnerHTML={{ __html: errors.errorMsg }}></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}