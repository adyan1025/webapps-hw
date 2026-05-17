"use strict";

function UserInsertOrUpdate() {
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

    React.useEffect(() => {
        ajax_alt("role/getAll",
            (jsObj) => setRoles(jsObj.roleList || []),
            (errMsg) => console.log("Failed to load roles: " + errMsg)
        );
    }, []);

    function handleChange(e) {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    }

    function insertSave() {
        var inputData = encodeURI(JSON.stringify(formData));
        var url = "webUser/insert?jsonData=" + inputData;

        ajax_alt(url,
            function(jsObj) {
                // jsObj contains field-level errors in each field
                setErrors({
                    userEmail: jsObj.userEmail,
                    userPassword: jsObj.userPassword,
                    userPassword2: jsObj.userPassword2,
                    userImage: jsObj.userImage,
                    birthday: jsObj.birthday,
                    membershipFee: jsObj.membershipFee,
                    userRoleId: jsObj.userRoleId,
                    errorMsg: jsObj.errorMsg
                });

                if (jsObj.errorMsg.length === 0 &&
                    jsObj.userEmail.length === 0 &&
                    jsObj.userPassword.length === 0 &&
                    jsObj.userPassword2.length === 0 &&
                    jsObj.userImage.length === 0 &&
                    jsObj.birthday.length === 0 &&
                    jsObj.membershipFee.length === 0 &&
                    jsObj.userRoleId.length === 0) {
                    setErrors(prev => ({ ...prev, errorMsg: "Record successfully inserted!" }));
                }
            },
            function(errMsg) {
                setErrors(prev => ({ ...prev, errorMsg: "Ajax call failed: " + errMsg }));
            }
        );
    }

    return (
        <div className="insertArea">
            <h3>Register New User</h3>
            <table>
                <tbody>
                    <tr>
                        <td>User ID</td>
                        <td><input type="text" value="(auto)" disabled /></td>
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
                        <td><button onClick={insertSave}>Save</button></td>
                        <td className="error" dangerouslySetInnerHTML={{ __html: errors.errorMsg }}></td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}