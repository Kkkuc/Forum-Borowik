namespace Application.DTOs.Auth;

public record RegisterRequest(string Email, string Login, string Nickname, string Password);