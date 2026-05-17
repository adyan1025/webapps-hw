const AjaxConcerts = (url) => {

    console.log("AjaxConcerts running");

    // Tell React that 'items' (an array of objects) is a state variable 
    // that (when changed) should redisplay this component.
    // Set its initial value to [], an empty array.
    const [items, setItems] = React.useState([]);

    // Tell React that "error" is a state variable that (when changed) 
    // should redisplay this component. Set its initial value to null.
    const [error, setError] = React.useState(null);

    const [isLoading, setIsLoading] = React.useState(true);

    // useEffect 2nd parameter is an array of elements that 
    // (if any of those state variables change) should trigger the function specified 
    // as the 1st useEffect parameter. 
    // RUN ONCE PATTERN: If you put [] as 2nd param, it runs the 1st param (fn) once. 
    React.useEffect(() => {

        // ajax_alt takes three parameters: the URL to read, Success Fn, Failure Fn.
        ajax_alt(
            url, // URL for AJAX call to invoke
            //"json/users.json", // URL for AJAX call to invoke
            //"webUser/getAll", // URL for AJAX call to invoke

            // success function (anonymous)
            function (dbList) {   // success function gets obj from ajax_alt
                if (dbList.dbError.length > 0) {
                    setError(dbList.dbError);
                } else {
                    console.log("in AjaxConcert, here is car list (on the next line):");
                    console.log(dbList.concertList);
                    setItems(dbList.concertList);
                }
                setIsLoading(false); // set isLoading last to prevent premature rendering. 
            },

            // failure function (also anonymous)
            function (msg) {       // failure function gets error message from ajax_alt
                setError(msg);
                setIsLoading(false); // set isLoading last to prevent premature rendering.
            }
        );
    },
        []);

    if (isLoading) {
        console.log("Is Loading...");
        return <div> Loading... </div>
    }

    if (error) {
        console.log("Error...");
        return <div>Error: {error} </div>;
    }

    console.log("items for UserTable on next line");
    console.log(items);

    /* Note that the sort icons are included (below) -- just to show you 
    how to style them -- but these icons do not have any functionality 
    in the Lab Activity. They'll get that in the HW of this module. */
    return (
        <div className="clickSort">
            <h3>
                Concert List
            </h3>
            <table>
                <thead>
                    <tr>
                        <th className="textAlignCenter">
                            Concert ID
                        </th>
                        <th>
                            <img src="icons/dark/blackDownSort.png" />
                            Concert Title
                        </th>
                        <th className="textAlignCenter">Image</th>
                        <th className="textAlignRight">
                            <img src="icons/dark/blackDownSort.png" />
                            Ticket Price
                        </th>
                        <th className="textAlignCenter">
                            <img src="icons/dark/blackDownSort.png" />
                            User Rating (Out of 5)
                        </th>
                        <th className="textAlignCenter">
                            <img src="icons/dark/blackDownSort.png" />
                            City Name
                        </th>
                        <th className="textAlignCenter">
                            <img src="icons/dark/blackDownSort.png" />
                            Attendance
                        </th>
                        <th className="textAlignCenter">
                            <img src="icons/dark/blackDownSort.png" />
                            Review
                        </th>
                        <th>Error</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        items.map((item, index) =>
                            <tr key={item.concert_id}>
                                <td className="simple textAlignCenter">{item.concert_id}</td>
                                <td className="simple textAlignCenter">{item.concert_title}</td>
                                <td className="simple textAlignCenter"><img src={item.image_url} /></td>
                                <td className="textAlignRight">{item.ticket_price}</td>
                                <td className="textAlignCenter">{item.user_rating}</td>
                                <td className="textAlignCenter">{item.city_name}</td>
                                <td className="textAlignCenter">{item.attendance}</td>
                                <td className="textAlignCenter">{item.review}</td>
                                <td>{item.errorMsg}</td>
                            </tr>
                        )
                    }
                </tbody>

            </table>
        </div>
    );

}; // function AjaxUsers 