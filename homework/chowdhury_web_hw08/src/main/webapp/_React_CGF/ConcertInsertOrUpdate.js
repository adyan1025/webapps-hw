"use strict";

function ConcertInsertOrUpdate() {
    const [formData, setFormData] = React.useState({
        concert_id: "",
        concert_title: "",
        image_url: "",
        ticket_price: "",
        user_rating: "",
        city_name: "",
        attendance: "",
        review: "",
        web_user_id: "",
        user_email: "",
        errorMsg: ""
    });

    const [errors, setErrors] = React.useState({
        concert_titleErr: "",
        image_urlErr: "",
        ticket_priceErr: "",
        user_ratingErr: "",
        city_nameErr: "",
        attendanceErr: "",
        reviewErr: "",
        web_user_idErr: "",
        errorMsg: ""
    });

    const [webUsers, setWebUsers] = React.useState([]);

    React.useEffect(() => {
        ajax_alt("webUser/getAll",
            (jsObj) => setWebUsers(jsObj.webUserList || []),
            (errMsg) => console.log("Failed to load users: " + errMsg)
        );
    }, []);

    function handleChange(e) {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    }

    function insertSave() {
        var inputData = encodeURI(JSON.stringify(formData));
        var url = "concert/insert?jsonData=" + inputData;

        ajax_alt(url,
            function(jsObj) {
                setErrors({
                    concert_titleErr: jsObj.concert_titleErr,
                    image_urlErr:     jsObj.image_urlErr,
                    ticket_priceErr:  jsObj.ticket_priceErr,
                    user_ratingErr:   jsObj.user_ratingErr,
                    city_nameErr:     jsObj.city_nameErr,
                    attendanceErr:    jsObj.attendanceErr,
                    reviewErr:        jsObj.reviewErr,
                    web_user_idErr:   jsObj.web_user_idErr,
                    errorMsg:         jsObj.errorMsg
                });

                if (jsObj.errorMsg.length === 0 && jsObj.concert_titleErr.length === 0) {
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
            <h3>Insert Concert</h3>
            <table>
                <tbody>
                    <tr>
                        <td>Concert ID</td>
                        <td><input type="text" value="(auto)" disabled /></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Concert Title</td>
                        <td><input type="text" id="concert_title" value={formData.concert_title} onChange={handleChange} /></td>
                        <td className="error">{errors.concert_titleErr}</td>
                    </tr>
                    <tr>
                        <td>Image URL</td>
                        <td><input type="text" id="image_url" value={formData.image_url} onChange={handleChange} /></td>
                        <td className="error">{errors.image_urlErr}</td>
                    </tr>
                    <tr>
                        <td>Ticket Price</td>
                        <td><input type="text" id="ticket_price" value={formData.ticket_price} onChange={handleChange} /></td>
                        <td className="error">{errors.ticket_priceErr}</td>
                    </tr>
                    <tr>
                        <td>User Rating</td>
                        <td><input type="text" id="user_rating" value={formData.user_rating} onChange={handleChange} /></td>
                        <td className="error">{errors.user_ratingErr}</td>
                    </tr>
                    <tr>
                        <td>City Name</td>
                        <td><input type="text" id="city_name" value={formData.city_name} onChange={handleChange} /></td>
                        <td className="error">{errors.city_nameErr}</td>
                    </tr>
                    <tr>
                        <td>Attendance</td>
                        <td><input type="text" id="attendance" value={formData.attendance} onChange={handleChange} /></td>
                        <td className="error">{errors.attendanceErr}</td>
                    </tr>
                    <tr>
                        <td>Review</td>
                        <td><input type="text" id="review" value={formData.review} onChange={handleChange} /></td>
                        <td className="error">{errors.reviewErr}</td>
                    </tr>
                    <tr>
                        <td>Web User</td>
                        <td>
                            <select id="web_user_id" value={formData.web_user_id} onChange={handleChange}>
                                <option value="">-- Select a User --</option>
                                {webUsers.map(u => (
                                    <option key={u.webUserId} value={u.webUserId}>
                                        {u.userEmail}
                                    </option>
                                ))}
                            </select>
                        </td>
                        <td className="error">{errors.web_user_idErr}</td>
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