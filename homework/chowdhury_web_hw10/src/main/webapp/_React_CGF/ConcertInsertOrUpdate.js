"use strict";

function ConcertInsertOrUpdate(props) {

    var action = "insert";
    var id = "";

    if (props.match && props.match.params && props.match.params.id) {
        id = props.match.params.id;
        action = "update";
    }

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
    const [isLoadingUserList, setIsLoadingUserList] = React.useState(true);
    const [isLoadingConcert, setIsLoadingConcert] = React.useState(true);
    const [isLoadingSave, setIsLoadingSave] = React.useState(false);

    React.useEffect(() => {

        ajax_alt("webUser/getAll",
            function (jsObj) {
                if (jsObj.dbError && jsObj.dbError.length > 0) {
                    setErrors(prev => ({ ...prev, web_user_idErr: jsObj.dbError }));
                } else {
                    setWebUsers(jsObj.webUserList || []);
                }
                setIsLoadingUserList(false);
            },
            function (errMsg) {
                setErrors(prev => ({ ...prev, errorMsg: errMsg }));
                setIsLoadingUserList(false);
            }
        );

        if (action === "update") {
            ajax_alt("concert/getById?concertId=" + id,
                function (jsObj) {

                    if (jsObj.errorMsg && jsObj.errorMsg.length > 0) {
                        setErrors(prev => ({ ...prev, errorMsg: jsObj.errorMsg }));
                        setIsLoadingConcert(false);
                        return;
                    }

                    // CRITICAL: convert nulls -> ""
                    for (let k in jsObj) {
                        if (jsObj[k] === null) jsObj[k] = "";
                    }

                    setFormData(jsObj);
                    setIsLoadingConcert(false);
                },
                function (errMsg) {
                    setErrors(prev => ({ ...prev, errorMsg: errMsg }));
                    setIsLoadingConcert(false);
                }
            );
        } else {
            setIsLoadingConcert(false);
        }

    }, []);

    function handleChange(e) {
        setFormData(prev => ({
            ...prev,
            [e.target.id]: e.target.value
        }));
    }

    function save() {

        setIsLoadingSave(true);

        var inputData = encodeURIComponent(JSON.stringify({
            concert_id: formData.concert_id,
            concert_title: formData.concert_title,
            image_url: formData.image_url,
            ticket_price: formData.ticket_price,
            user_rating: formData.user_rating,
            city_name: formData.city_name,
            attendance: formData.attendance,
            review: formData.review,
            web_user_id: formData.web_user_id
        }));

        ajax_alt("concert/" + action + "?jsonData=" + inputData,
            function (jsObj) {
                if (jsObj.errorMsg.length === 0) {
                    jsObj.errorMsg = "Record Saved!";
                }
                setErrors(jsObj);
                setIsLoadingSave(false);
            },
            function (errMsg) {
                setErrors(prev => ({ ...prev, errorMsg: errMsg }));
                setIsLoadingSave(false);
            }
        );
    }

    if (isLoadingUserList || isLoadingConcert || isLoadingSave) {
        return <div>...Loading...</div>;
    }

    return (
        <div className="insertArea">
            <div>
                <h3>{action === "update" ? "Update Concert" : "Insert Concert"}</h3>

                <table>
                    <tbody>

                        <tr>
                            <td>Concert ID</td>
                            <td>
                                <input
                                    value={action === "update" ? formData.concert_id : "(auto)"}
                                    disabled
                                />
                            </td>
                        </tr>

                        <tr>
                            <td>Title</td>
                            <td>
                                <input id="concert_title" value={formData.concert_title} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.concert_titleErr}</td>
                        </tr>

                        <tr>
                            <td>Image URL</td>
                            <td>
                                <input id="image_url" value={formData.image_url} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.image_urlErr}</td>
                        </tr>

                        <tr>
                            <td>Ticket Price</td>
                            <td>
                                <input id="ticket_price" value={formData.ticket_price} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.ticket_priceErr}</td>
                        </tr>

                        <tr>
                            <td>User Rating</td>
                            <td>
                                <input id="user_rating" value={formData.user_rating} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.user_ratingErr}</td>
                        </tr>

                        <tr>
                            <td>City Name</td>
                            <td>
                                <input id="city_name" value={formData.city_name} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.city_nameErr}</td>
                        </tr>

                        <tr>
                            <td>Attendance</td>
                            <td>
                                <input id="attendance" value={formData.attendance} onChange={handleChange} />
                            </td>
                            <td className="error">{errors.attendanceErr}</td>
                        </tr>

                        <tr>
                            <td>Review</td>
                            <td>
                                <input id="review" value={formData.review} onChange={handleChange} />
                            </td>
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
                            <td><button onClick={save}>Save</button></td>
                            <td className="error" colSpan="2" dangerouslySetInnerHTML={{ __html: errors.errorMsg }} />
                        </tr>

                    </tbody>
                </table>
            </div>
        </div>
    );
}