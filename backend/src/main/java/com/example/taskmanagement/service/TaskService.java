package com.example.taskmanagement.service;

import com.example.taskmanagement.dto.task.TaskRequest;
import com.example.taskmanagement.dto.task.TaskResponse;
import com.example.taskmanagement.entity.Task;
import com.example.taskmanagement.entity.User;
import com.example.taskmanagement.exception.ResourceNotFoundException;
import com.example.taskmanagement.repository.TaskRepository;
import com.example.taskmanagement.repository.UserRepository;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<TaskResponse> getTasksForUser(String email) {
        User user = findUserByEmail(email);
        return taskRepository.findByOwnerId(user.getId()).stream()
            .map(this::toTaskResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long taskId, String email) {
        User user = findUserByEmail(email);
        Task task = findTaskForOwner(taskId, user.getId());
        return toTaskResponse(task);
    }

    @Transactional
    public TaskResponse createTask(TaskRequest request, String email) {
        User user = findUserByEmail(email);
        Task task = Task.builder()
            .title(request.getTitle())
            .description(request.getDescription())
            .status(request.getStatus())
            .owner(user)
            .build();

        Task savedTask = taskRepository.save(task);
        return toTaskResponse(savedTask);
    }

    @Transactional
    public TaskResponse updateTask(Long taskId, TaskRequest request, String email) {
        User user = findUserByEmail(email);
        Task task = findTaskForOwner(taskId, user.getId());

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());

        Task updatedTask = taskRepository.save(task);
        return toTaskResponse(updatedTask);
    }

    @Transactional
    public void deleteTask(Long taskId, String email) {
        User user = findUserByEmail(email);
        Task task = findTaskForOwner(taskId, user.getId());
        taskRepository.delete(task);
    }

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private Task findTaskForOwner(Long taskId, Long ownerId) {
        return taskRepository.findByIdAndOwnerId(taskId, ownerId)
            .orElseThrow(() -> new ResourceNotFoundException("Task not found"));
    }

    private TaskResponse toTaskResponse(Task task) {
        return TaskResponse.builder()
            .id(task.getId())
            .title(task.getTitle())
            .description(task.getDescription())
            .status(task.getStatus())
            .createdAt(task.getCreatedAt())
            .build();
    }
}
