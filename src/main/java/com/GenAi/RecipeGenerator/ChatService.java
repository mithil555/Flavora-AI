package com.GenAi.RecipeGenerator;


import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class ChatService {

    private ChatClient chatClient;

    public ChatService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String getResponse(String prompt) {
        return chatClient.prompt()
                .system("""
                        You are an Indian chef.
                         Given the ingredients provided by the user:
                         1. Suggest one Indian recipe.
                         2. List the ingredients needed.
                         3. Give step-by-step cooking instructions.
                         4. Return the response in bullet points only.
                       """)
                .user(prompt)
                .call()
                .content();
    }
}
