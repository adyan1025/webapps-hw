const UserFilterSortTable = (url) => {

    console.log("AjaxUsers running");

    const [items, setItems] = React.useState([]);
    const [originalItems, setOriginalItems] = React.useState([]);
    const [error, setError] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(true);
    const [filterInput, setFilterInput] = React.useState("");
    const [filterValue, setFilterValue] = React.useState("");

    React.useEffect(() => {
        ajax_alt(
            url,
            function (dbList) {
                if (dbList.dbError.length > 0) {
                    setError(dbList.dbError);
                } else {
                    setItems(dbList.webUserList);
                    setOriginalItems(dbList.webUserList);
                }
                setIsLoading(false);
            },
            function (msg) {
                setError(msg);
                setIsLoading(false);
            }
        );
    }, []);

    const handleSearch = () => setFilterValue(filterInput);

    const handleClear = () => {
        setFilterInput("");
        setFilterValue("");
    };

    const handleSort = (column, dataType) => {
        setItems(ClickSortable(originalItems, column, dataType));
    };

    const matchesFilter = (item) => {
        if (!filterValue) return true;
        const search = filterValue.toLowerCase();
        return (
            String(item.webUserId).toLowerCase().includes(search) ||
            String(item.userEmail).toLowerCase().includes(search) ||
            String(item.birthday).toLowerCase().includes(search) ||
            String(item.membershipFee).toLowerCase().includes(search) ||
            String(item.userRoleId).toLowerCase().includes(search) ||
            String(item.userRoleType).toLowerCase().includes(search) ||
            String(item.errorMsg).toLowerCase().includes(search)
        );
    };

    const filteredItems = items.filter(matchesFilter);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    const SortTh = ({ column, dataType, className, children }) => (
        <th className={className} onClick={() => handleSort(column, dataType)} style={{ cursor: "pointer" }}>
            <img src="icons/light/whiteDownSort.png" />
            {children}
        </th>
    );

    function deleteListEle(theList, indx) {

        // This javascript "built in function" removes 1 element (2nd param),
        // starting from position indx (1st param)
        theList.splice(indx,1);

        // You have to make React aware that the list has actually changed 
        // or else it won't re-render. Converting to JSON and back does the trick. 
        return JSON.parse(JSON.stringify(theList));
    }

    // invoke a web API passing in userId to say which record you want to delete. 
    // but also remove the row (of the clicked upon icon) from the HTML table -- 
    // if Web API sucessful... 
    function deleteUser(userObj, indx) {

        console.log("To delete user " + userObj.userEmail + "?");

        if (confirm("Do you really want to delete " + userObj.userEmail + "?")) {

            ajax_alt(
                "webUser/delete?userId=" + userObj.webUserId,

                function (result) {          // AJAX call succeeded
                    if (result.errorMsg.length > 0) {
                        setError("Could not delete user: " + result.errorMsg);
                    } else {
                        setItems(deleteListEle(items, indx));
                    }
                },

                function (errorMsg) {        // AJAX call itself failed
                    setError("AJAX Error: " + errorMsg);
                }
            );

        }
    } // deleteUser

    return (
        <div className="clickSort">
            <div className="tableTitle">
                <h3>Web User List</h3>
                <img src="icons/light/whiteInsert.png" onClick={() => window.location.hash = "#/userInsert"}/>
            </div>

            <div className="filterBar">
                <label htmlFor="userFilter">Filter: </label>
                <input
                    id="userFilter"
                    type="text"
                    value={filterInput}
                    onChange={(e) => setFilterInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Enter filter value..."
                />
                <button onClick={handleSearch}>Search</button>
                <button onClick={handleClear}>Clear</button>
            </div>

            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th></th>
                        <SortTh column="userID" dataType="number">Web User ID</SortTh>
                        <SortTh column="userEmail" dataType="string">Email</SortTh>
                        <th className="textAlignCenter">Image</th>
                        <SortTh column="birthday" dataType="date" className="textAlignCenter">Birthday</SortTh>
                        <SortTh column="membershipFee" dataType="number" className="textAlignRight">Membership Fee</SortTh>
                        <SortTh column="userRoleType" dataType="string">Role</SortTh>
                        <th>Error</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredItems.map((item, index) =>
                        <tr key={item.webUserId}>
                            <td className="textAlignCenter" onClick={() => deleteUser(item, index)}   >
                                <img src="icons/light/delete.png" />
                            </td>
                            <td className="textAlignCenter">
                                <img src="icons/light/whiteUpdate.png" onClick={() => window.location.hash = `#/userUpdate/${item.webUserId}`} />
                            </td>
                            <td className="textAlignCenter">{item.webUserId}</td>
                            <td className="textAlignCenter">{item.userEmail}</td>
                            <td className="shadowImage textAlignCenter"><img src={item.userImage} /></td>
                            <td className="textAlignCenter">{item.birthday}</td>
                            <td className="textAlignRight">{item.membershipFee}</td>
                            <td className="nowrap">{item.userRoleId} {item.userRoleType}</td>
                            <td>{item.errorMsg}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

};