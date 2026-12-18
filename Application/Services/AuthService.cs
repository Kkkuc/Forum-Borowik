using Application.DTOs;
using Application.Interfaces;
using Domain.Models;
using Microsoft.AspNetCore.Identity;

namespace Application.Services;

public class AuthService(
    SignInManager<ApplicationUser> signInManager,
    UserManager<ApplicationUser> userManager) : IAuthService
{
    public Task<IdentityResult> RegisterAsync(RegisterDto dto)
    {
        throw new NotImplementedException();
    }

    public async Task LogoutAsync()
    {
        await signInManager.SignOutAsync();
    }
}