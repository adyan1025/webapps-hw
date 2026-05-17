package com.chowdhury_web;

import org.springframework.web.bind.annotation.RestController;

import org.springframework.web.bind.annotation.RequestMapping;

@RestController
public class Controller {
    
    @RequestMapping("/recipe-map")
    public String helloController() {
        return "<h1>Map for your recipes.</h1>";
    }

}
