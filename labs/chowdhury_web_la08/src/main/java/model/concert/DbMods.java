package model.concert;

import dbUtils.*;

public class DbMods {
    /*
     * Returns a "StringData" object that is full of field level validation
     * error messages (or "" for any field that passes validation).
     */
    private static StringData validate(StringData inputData) {

        StringData errorMsgs = new StringData();

        /*
         * Useful to copy field names from StringData as a reference
         * public String webUserId = "";
         * public String userEmail = "";
         * public String userPassword = "";
         * public String userPassword2 = "";
         * public String userImage = "";
         * public String birthday = "";
         * public String membershipFee = "";
         * public String userRoleId = ""; // Foreign Key
         * public String userRoleType = ""; // joined from user_role table
         */
        // Validation
        errorMsgs.concert_title = Validate.stringMsg(inputData.concert_title, 45, true);
        errorMsgs.city_name = Validate.stringMsg(inputData.city_name, 45, true);
        errorMsgs.web_user_id = Validate.integerMsg(inputData.web_user_id, true);
        errorMsgs.image_url = Validate.stringMsg(inputData.image_url, 300, false);
        errorMsgs.ticket_price = Validate.decimalMsg(inputData.ticket_price, false);
        errorMsgs.user_rating = Validate.integerMsg(inputData.user_rating, false);
        errorMsgs.attendance = Validate.stringMsg(inputData.attendance, 45, false);
        errorMsgs.review = Validate.stringMsg(inputData.review, 300, false);

        return errorMsgs;
    } // validate

    public static StringData insert(StringData inputData, DbConn dbc) {

        StringData errorMsgs = new StringData();
        errorMsgs = validate(inputData);
        if (errorMsgs.characterCount() > 0) { // at least one field has an error, don't go any further.
            errorMsgs.errorMsg = "Please try again";
            return errorMsgs;

        } else { // all fields passed validation

            /*
             * String sql =
             * "SELECT web_user_id, user_email, user_password, membership_fee, birthday, "+
             * "web_user.user_role_id, user_role_type "+
             * "FROM web_user, user_role where web_user.user_role_id = user_role.user_role_id "
             * +
             * "ORDER BY web_user_id ";
             */
            // Start preparing SQL statement
            String sql = "INSERT INTO concert (concert_title, image_url, ticket_price, user_rating, city_name, attendance, review, web_user_id) values (?,?,?,?,?,?,?,?)";

            // PrepStatement is Sally's wrapper class for java.sql.PreparedStatement
            // Only difference is that Sally's class takes care of encoding null
            // when necessary. And it also System.out.prints exception error messages.
            PrepStatement pStatement = new PrepStatement(dbc, sql);

            // Encode string values into the prepared statement (wrapper class).
            pStatement.setString(1, inputData.concert_title); // string type is simple
            pStatement.setString(2, inputData.image_url);
            pStatement.setBigDecimal(3, Validate.convertDecimal(inputData.ticket_price));
            pStatement.setInt(4, Validate.convertInteger(inputData.user_rating));
            pStatement.setString(5, inputData.city_name);
            pStatement.setString(6, inputData.attendance);
            pStatement.setString(7, inputData.review);
            pStatement.setInt(8, Validate.convertInteger(inputData.web_user_id));

            // here the SQL statement is actually executed
            int numRows = pStatement.executeUpdate();

            // This will return empty string if all went well, else all error messages.
            errorMsgs.errorMsg = pStatement.getErrorMsg();
            if (errorMsgs.errorMsg.length() == 0) {
                if (numRows == 1) {
                    errorMsgs.errorMsg = ""; // This means SUCCESS. Let the user interface decide how to tell this to
                                             // the user.
                } else {
                    // probably never get here unless you forgot your WHERE clause and did a bulk
                    // sql update.
                    errorMsgs.errorMsg = numRows + " records were inserted when exactly 1 was expected.";
                }
            } else if (errorMsgs.errorMsg.contains("foreign key")) {
                errorMsgs.errorMsg = "Invalid Web User Role Id - " + errorMsgs.errorMsg;
            } else if (errorMsgs.errorMsg.contains("Duplicate entry")) {
                errorMsgs.errorMsg = "Duplicate Entry- " + errorMsgs.errorMsg;
            }

        } // customerId is not null and not empty string.
        return errorMsgs;
    } // insert

}
