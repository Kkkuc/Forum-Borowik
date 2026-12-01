namespace Application.DTOs.Auth;

public record LoginRequest(string LoginOrEmail, string Password);