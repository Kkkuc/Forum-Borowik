using Application.DTOs.Auth;
using Microsoft.AspNetCore.Identity;

namespace Application.Interfaces.Auth;

public interface IAuthService
{
    Task<IdentityResult> Register(RegisterRequest request);
    Task<string?> Login(LoginRequest request);
}