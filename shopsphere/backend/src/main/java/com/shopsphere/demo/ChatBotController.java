package com.shopsphere.demo;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
public class ChatBotController {
private final ChatBotService chatBotService;

  @GetMapping("/query")
  public ResponseEntity<Map<String, String>> query(@RequestParam String question) {
    return ResponseEntity.ok(Map.of("answer", chatBotService.answerUserQuery(question)));
  }
}
