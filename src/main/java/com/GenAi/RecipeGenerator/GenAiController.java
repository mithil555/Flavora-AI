package com.GenAi.RecipeGenerator;


import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.stringtemplate.v4.ST;

@CrossOrigin("*")
@RestController
public class GenAiController {

    private ChatService chatService;

    public GenAiController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/api/get-recipe")
    public String getResponse(@RequestParam String prompt){
        return chatService.getResponse(prompt);
    }
}
