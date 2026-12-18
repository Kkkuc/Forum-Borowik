using Application.DTOs;
using Application.Interfaces;
using Domain.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Application.Services;

public class AuthService(
    SignInManager<ApplicationUser> signInManager,
    UserManager<ApplicationUser> userManager) : IAuthService
{
    public async Task<IdentityResult> RegisterAsync(RegisterDto dto)
    {
        var login = dto.Login.Trim();
        var normalizedLogin = login.ToUpperInvariant();
        var email = dto.Email.Trim();
        var userName = dto.UserName;
        
        if (await userManager.Users.AnyAsync(u => u.NormalizedLogin == normalizedLogin))
        {
            return IdentityResult.Failed(new IdentityError
            {
                Code = "DuplicateLogin",
                Description = "This login is already taken."
            });
        }
        
        var user = new ApplicationUser
        {
            Email = email,
            UserName = userName,
            NormalizedLogin = normalizedLogin,
            Login = login
        };

        return await userManager.CreateAsync(user, dto.Password);
    }

    public async Task LogoutAsync()
    {
        await signInManager.SignOutAsync();
    }

    public async Task<SignInResult> LoginAsync(LoginDto dto)
    {
        var normalizedLogin = dto.Login.Trim().ToUpperInvariant();
        
        var user = await userManager.Users.FirstOrDefaultAsync(u => u.NormalizedLogin == normalizedLogin);
        if (user is null)
        {
            return SignInResult.Failed;
        }
        return await signInManager.PasswordSignInAsync(
            user, dto.Password, isPersistent: dto.RememberMe, lockoutOnFailure: false);
        // TODO: Think about lockoutOnFailure
    }
}