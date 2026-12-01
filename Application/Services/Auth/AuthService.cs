using Application.DTOs.Auth;
using Application.Interfaces.Auth;
using Domain.Models;
using Microsoft.AspNetCore.Identity;

namespace Application.Services.Auth;

public class AuthService(UserManager<User> userManager): IAuthService
{
    public async Task<IdentityResult> Register(RegisterRequest request)
    {
        if (await userManager.FindByEmailAsync(request.Email) is not null)
        {
            return IdentityResult.Failed(new IdentityError
            {
                Code = "DuplicateEmail",
                Description = $"Email '{request.Email}' is already registered."
            });
        }

        if (await userManager.FindByNameAsync(request.Login) is not null)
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
            UserName = request.Login,
            Nickname = request.Nickname
        };
        
        return await userManager.CreateAsync(user, request.Password);
    }
}