package com.chowdhury_web;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import dbUtils.*;
import jakarta.servlet.http.*;
import model.webUser.*;

@RestController
public class SessionController {

    @RequestMapping(value = "/session/logon", produces = "application/json")
    public String logonController(@RequestParam("user_email") String email,
                                  @RequestParam("user_password") String password,
                                  HttpServletRequest request) {
        HttpSession session = request.getSession();
        StringData sd = new StringData();
        sd.errorMsg = "Credentials not found.";
        session.invalidate();
        return Json.toJson(sd);
    }

    @RequestMapping(value = "/session/getProfile", produces = "application/json")
    public String getProfileController(HttpServletRequest request) {
        HttpSession session = request.getSession();
        StringData sd = new StringData();
        sd.errorMsg = "Cannot show profile -- no user logged in.";
        return Json.toJson(sd);
    }

    @RequestMapping(value = "/session/logoff", produces = "application/json")
    public String logoffController(HttpServletRequest request) {
        HttpSession session = request.getSession();
        StringData sd = new StringData();
        session.invalidate();
        sd.errorMsg = "User is now logged off.";
        return Json.toJson(sd);
    }
}