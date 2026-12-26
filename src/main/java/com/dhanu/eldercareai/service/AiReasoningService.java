package com.dhanu.eldercareai.service;

import org.springframework.ai.chat.client.ChatClient;

public class AiReasoningService {
    private final ChatClient chatClient;
    AiReasoningService(ChatClient.Builder builder){
        chatClient = builder.build();
    }

}
