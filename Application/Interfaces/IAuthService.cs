using Application.DTOs;
using Microsoft.AspNetCore.Identity;

namespace Application.Interfaces;

public interface IAuthService
{
    Task<IdentityResult> RegisterAsync(RegisterDto dto);
    Task LogoutAsync();
    Task<SignInResult> LoginAsync(LoginDto dto);
    Task<string> Me(string userId);
}