package com.example.taskmanagement.controller;

import com.example.taskmanagement.dto.task.TaskRequest;
import com.example.taskmanagement.dto.task.TaskResponse;
import com.example.taskmanagement.service.TaskService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskService taskService;

    // =========================
    // GET ALL TASKS
    // =========================
    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks(Principal principal) {

        List<TaskResponse> tasks =
                taskService.getTasksForUser(principal.getName());

        return ResponseEntity.ok(tasks);
    }

    // =========================
    // GET TASK BY ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(
            @PathVariable Long id,
            Principal principal
    ) {

        TaskResponse task =
                taskService.getTaskById(id, principal.getName());

        return ResponseEntity.ok(task);
    }

    // =========================
    // CREATE TASK
    // =========================
    @PostMapping
    public ResponseEntity<?> createTask(
            @Valid @RequestBody TaskRequest request,
            Principal principal
    ) {

        try {

            TaskResponse createdTask =
                    taskService.createTask(request, principal.getName());

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(createdTask);

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("ERROR: " + e.getMessage());
        }
    }

    // =========================
    // UPDATE TASK
    // =========================
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(
            @PathVariable Long id,
            @Valid @RequestBody TaskRequest request,
            Principal principal
    ) {

        try {

            TaskResponse updatedTask =
                    taskService.updateTask(id, request, principal.getName());

            return ResponseEntity.ok(updatedTask);

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("ERROR: " + e.getMessage());
        }
    }

    // =========================
    // DELETE TASK
    // =========================
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(
            @PathVariable Long id,
            Principal principal
    ) {

        try {

            taskService.deleteTask(id, principal.getName());

            return ResponseEntity.noContent().build();

        } catch (Exception e) {

            e.printStackTrace();

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("ERROR: " + e.getMessage());
        }
    }
}