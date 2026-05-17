const ConcertFilterSortTable = (url) => {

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
                    setItems(dbList.concertList);
                    setOriginalItems(dbList.concertList);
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
            String(item.concert_id).toLowerCase().includes(search) ||
            String(item.concert_title).toLowerCase().includes(search) ||
            String(item.ticket_price).toLowerCase().includes(search) ||
            String(item.user_rating).toLowerCase().includes(search) ||
            String(item.city_name).toLowerCase().includes(search) ||
            String(item.attendance).toLowerCase().includes(search) ||
            String(item.review).toLowerCase().includes(search) ||
            String(item.user_email).toLowerCase().includes(search) ||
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
        theList.splice(indx, 1);
        return JSON.parse(JSON.stringify(theList));
    }

    function deleteConcert(concertObj, indx) {
        if (confirm("Do you really want to delete \"" + concertObj.concert_title + "\"?")) {
            ajax_alt(
                "concert/delete?concertId=" + concertObj.concert_id,

                function (result) {
                    if (result.errorMsg.length > 0) {
                        setError("Could not delete concert: " + result.errorMsg);
                    } else {
                        setItems(deleteListEle(items, indx));
                        setOriginalItems(deleteListEle(originalItems, indx));
                    }
                },

                function (errorMsg) {
                    setError("AJAX Error: " + errorMsg);
                }
            );
        }
    }

    return (
        <div className="clickSort">
            <div className="tableTitle">
                <h3>Concert List</h3>
                <img src="icons/light/whiteInsert.png" onClick={() => window.location.hash = "#/concertInsert"}/>
            </div>

            <div className="filterBar">
                <label htmlFor="concertFilter">Filter: </label>
                <input
                    id="concertFilter"
                    type="text"
                    value={filterInput}
                    onChange={(e) => setFilterInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Enter filter value..."
                />
                <button onClick={handleSearch}>Search</button>
                <button onClick={handleClear}>Clear</button>
            </div>

            <table className="concertTable">
                <thead>
                    <tr>
                        <th></th>
                        <th></th>
                        <SortTh column="concert_id" dataType="number">Concert ID</SortTh>
                        <SortTh column="concert_title" dataType="string">Concert Title</SortTh>
                        <th className="textAlignCenter">Image</th>
                        <SortTh column="ticket_price" dataType="number" className="textAlignRight">Ticket Price</SortTh>
                        <SortTh column="user_rating" dataType="number" className="textAlignRight">User Rating</SortTh>
                        <SortTh column="city_name" dataType="string" className="textAlignCenter">City Name</SortTh>
                        <SortTh column="attendance" dataType="string" className="textAlignCenter">Attendance</SortTh>
                        <SortTh column="review" dataType="string" className="textAlignCenter">Review</SortTh>
                        <SortTh column="user_email" dataType="string" className="textAlignCenter">User Email</SortTh>
                        <th>Error</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredItems.map((item, index) =>
                        <tr key={item.concert_id}>
                            <td className="textAlignCenter" onClick={() => deleteConcert(item, filteredItems.indexOf(item))}>
                                <img src="icons/light/delete.png" />
                            </td>
                            <td className="textAlignCenter">
                                <img src="icons/light/whiteUpdate.png" onClick={() => window.location.hash = `#/concertUpdate/${item.concert_id}`} />
                            </td>
                            <td className="simple textAlignCenter">{item.concert_id}</td>
                            <td className="simple textAlignCenter">{item.concert_title}</td>
                            <td className="simple textAlignCenter"><img src={item.image_url} /></td>
                            <td className="textAlignRight">{item.ticket_price}</td>
                            <td className="textAlignRight">{item.user_rating}</td>
                            <td className="textAlignCenter">{item.city_name}</td>
                            <td className="textAlignCenter">{item.attendance}</td>
                            <td className="textAlignCenter">{item.review}</td>
                            <td className="textAlignCenter">{item.user_email}</td>
                            <td>{item.errorMsg}</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

};