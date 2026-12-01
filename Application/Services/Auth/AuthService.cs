using Application.DTOs.Auth;
using Application.Interfaces.Auth;
using Domain.Models;
using Infrastructure.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Application.Services.Auth;

public class AuthService(AppDbContext context, IPasswordHasher<User> passwordHasher, ITokenService tokenService) : IAuthService
{
    public async Task<IdentityResult> Register(RegisterRequest request)
    {
        if (await context.Users.AnyAsync(u => u.Email == request.Email))
        {
            return IdentityResult.Failed(new IdentityError
            {
                Code = "DuplicateEmail",
                Description = $"Email '{request.Email}' is already registered."
            });
        }

        if (await context.Users.AnyAsync(u => u.Login == request.Login))
        {
            return IdentityResult.Failed(new IdentityError
            {
                Code = "DuplicateLogin",
                Description = $"Login '{request.Login}' is already taken."
            });
        }

        var user = new User
        {
            Id = Guid.NewGuid(),
            Email = request.Email,
            Login = request.Login,
            Nickname = request.Nickname
        };

        user.PasswordHash = passwordHasher.HashPassword(user, request.Password);

        context.Users.Add(user);
        await context.SaveChangesAsync();

        return IdentityResult.Success;
    }

    public async Task<string?> Login(LoginRequest request)
    {
        var user = await context.Users.FirstOrDefaultAsync(u =>
            u.Login == request.LoginOrEmail || u.Email == request.LoginOrEmail);

        if (user is null)
        {
            return null;
        }

        var verification = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        switch (verification)
        {
            case PasswordVerificationResult.Failed:
                return null;
            case PasswordVerificationResult.SuccessRehashNeeded:
                user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
                await context.SaveChangesAsync();
                break;
            case PasswordVerificationResult.Success:
                break;
            default:
                throw new ArgumentOutOfRangeException();
        }

        return tokenService.CreateToken(user);
    }
}