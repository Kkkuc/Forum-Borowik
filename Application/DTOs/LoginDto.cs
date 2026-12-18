namespace Application.DTOs;

public record LoginDto(string Login, string Password, bool RememberMe = false);